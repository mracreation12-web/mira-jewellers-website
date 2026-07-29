/**
 * MIRA JEWELLERS — ROLE CONTEXT
 * Sprint 6.4 — Observable Role & Permission State
 *
 * Centralized state container for the current user's role, permissions,
 * and access level. Observable via subscription pattern.
 *
 * Responsibilities:
 *   - Store and expose the current user's role
 *   - Expose the resolved permission set for the current role
 *   - Emit RBAC events via SessionEventBus
 *   - Provide convenience authorization helpers scoped to current user
 *   - Support role changes (for future multi-admin, role switching)
 *   - Prevent privilege escalation
 *
 * Integration:
 *   Depends on: PermissionEngine, SessionEventBus, rbac-definitions
 *   Consumed by: RouteGuard (canNavigate), admin.js (sidebar/UI auth)
 *
 * Does NOT:
 *   - Persist role (that's SessionManager/AuthProvider's job)
 *   - Modify AuthState
 *   - Touch storage or network
 *
 * Future: Supabase JWT claim extraction, role switching UI, multi-tenant.
 */

import { PermissionEngine } from './permission-engine.js';
import { ROLES, ROLE_META, ROUTE_PERMISSIONS } from './rbac-definitions.js';
import { SessionEventBus } from '../auth/session-events.js';

/**
 * RBAC event names emitted via SessionEventBus.
 */
const RBAC_EVENTS = Object.freeze({
    ROLE_CHANGED:        'role:changed',
    PERMISSION_GRANTED:  'permission:granted',
    PERMISSION_REVOKED:  'permission:revoked',
    ACCESS_GRANTED:      'access:granted',
    ACCESS_DENIED:       'access:denied'
});

class RoleContext {
    static _instance = null;

    static getInstance() {
        if (!RoleContext._instance) {
            RoleContext._instance = new RoleContext();
        }
        return RoleContext._instance;
    }

    constructor() {
        if (RoleContext._instance) {
            throw new Error('RoleContext is a singleton. Use getInstance().');
        }

        this._engine = PermissionEngine.getInstance();
        this._eventBus = SessionEventBus.getInstance();

        /** @type {string|null} Current role identifier */
        this._role = null;

        /** @type {Set<string>} Resolved permissions for current role */
        this._permissions = Object.freeze(new Set());

        /** @type {Map<string, Set<Function>>} Subscribers by channel */
        this._listeners = new Map();
    }

    // ─── ROLE STATE ───────────────────────────────────────────────

    /** Current role identifier (or null if no role set) */
    get role() { return this._role; }

    /** Human-readable role label */
    get roleLabel() {
        const meta = this._role ? ROLE_META[this._role] : null;
        return meta ? meta.label : 'No Role';
    }

    /** Role metadata object */
    get roleMeta() {
        return this._role ? (ROLE_META[this._role] || null) : null;
    }

    /** Numeric access level (0–100) */
    get accessLevel() {
        const meta = this.roleMeta;
        return meta ? meta.level : 0;
    }

    /** The resolved permission set for the current role (frozen) */
    get permissions() { return this._permissions; }

    /** Whether a role is currently set */
    get hasRole() { return this._role !== null; }

    // ─── ROLE MANAGEMENT ──────────────────────────────────────────

    /**
     * Set the current user's role.
     * Resolves permissions, emits events, notifies subscribers.
     * @param {string} role — One of ROLES values
     * @returns {boolean} — true if role was set successfully
     */
    setRole(role) {
        if (!role) return false;

        // Validate the role
        if (!this._engine.isValidRole(role)) {
            console.warn(`[RoleContext] Invalid role: "${role}"`);
            return false;
        }

        const previousRole = this._role;
        const previousPermissions = this._permissions;

        // Update role
        this._role = role;
        this._permissions = this._engine.resolvePermissions(role);

        // Emit role changed event
        if (previousRole !== role) {
            this._eventBus.emit(RBAC_EVENTS.ROLE_CHANGED, {
                previousRole,
                currentRole: role,
                permissions: Array.from(this._permissions)
            });

            // Compute permission diff for granular events
            if (previousRole) {
                this._emitPermissionDiff(previousPermissions, this._permissions);
            }
        }

        // Notify local subscribers
        this._notifyListeners('role', { role, previousRole });

        return true;
    }

    /**
     * Initialize role from a user object.
     * Extracts the role field from the user data provided by auth.
     * @param {Object} user — User object from auth layer
     * @returns {boolean}
     */
    initFromUser(user) {
        if (!user) return false;

        // Look for role in standard locations (future: JWT claims)
        const role = user.role
            || user.userRole
            || user.claims?.role
            || ROLES.ADMIN; // Default fallback for single-admin mode

        return this.setRole(role);
    }

    /**
     * Clear the current role (logout/session expiry).
     */
    clearRole() {
        const previousRole = this._role;
        this._role = null;
        this._permissions = Object.freeze(new Set());
        this._engine.clearCache();

        if (previousRole) {
            this._eventBus.emit(RBAC_EVENTS.ROLE_CHANGED, {
                previousRole,
                currentRole: null,
                permissions: []
            });
        }

        this._notifyListeners('role', { role: null, previousRole });
    }

    // ─── PERMISSION CHECKS (CURRENT USER) ─────────────────────────

    /**
     * Check if the current user has a specific permission.
     * @param {string} permission
     * @returns {boolean}
     */
    hasPermission(permission) {
        return this._permissions.has(permission);
    }

    /**
     * Check if current user has ANY of the given permissions.
     * @param {string[]} permissions
     * @returns {boolean}
     */
    hasAnyPermission(permissions) {
        if (!permissions || permissions.length === 0) return false;
        return permissions.some(p => this._permissions.has(p));
    }

    /**
     * Check if current user has ALL of the given permissions.
     * @param {string[]} permissions
     * @returns {boolean}
     */
    hasAllPermissions(permissions) {
        if (!permissions || permissions.length === 0) return false;
        return permissions.every(p => this._permissions.has(p));
    }

    /**
     * Check if current user can access a specific admin page.
     * @param {string} pageName — e.g. 'products', 'analytics'
     * @returns {boolean}
     */
    canAccess(pageName) {
        if (!this._role) return false;
        const result = this._engine.canAccess(this._role, pageName);

        // Emit access event
        if (result) {
            this._eventBus.emit(RBAC_EVENTS.ACCESS_GRANTED, {
                role: this._role,
                page: pageName
            });
        } else {
            this._eventBus.emit(RBAC_EVENTS.ACCESS_DENIED, {
                role: this._role,
                page: pageName,
                required: this._engine.getRoutePermission(pageName)
            });
        }

        return result;
    }

    /**
     * Check page access without emitting events.
     * Used for UI visibility calculations (sidebar, cards, buttons).
     * @param {string} pageName
     * @returns {boolean}
     */
    canView(pageName) {
        if (!this._role) return false;
        return this._engine.canAccess(this._role, pageName);
    }

    /**
     * Determine the UI access mode for a permission.
     * Returns one of: 'full', 'readonly', 'disabled', 'hidden'
     * @param {string} viewPermission — The view/read permission
     * @param {string} [editPermission] — The edit/write permission (optional)
     * @returns {'full'|'readonly'|'disabled'|'hidden'}
     */
    getAccessMode(viewPermission, editPermission) {
        if (!this._role) return 'hidden';

        const canView = this._permissions.has(viewPermission);
        if (!canView) return 'hidden';

        if (!editPermission) return 'full';

        const canEdit = this._permissions.has(editPermission);
        return canEdit ? 'full' : 'readonly';
    }

    // ─── PRIVILEGE ESCALATION PREVENTION ──────────────────────────

    /**
     * Check if the current user can assign a role to another user.
     * Prevents privilege escalation — user cannot assign roles above their own.
     * @param {string} targetRole — The role to assign
     * @returns {boolean}
     */
    canAssignRole(targetRole) {
        if (!this._role) return false;

        // Must have user management permission
        if (!this._permissions.has('users.manage')) return false;

        // Cannot assign a role higher than own level
        return !this._engine.isHigherRole(targetRole, this._role);
    }

    // ─── SUBSCRIPTION ─────────────────────────────────────────────

    /**
     * Subscribe to role context changes.
     * @param {string} id — Subscriber identifier
     * @param {Function} callback — ({ role, previousRole }) => void
     * @returns {Function} Unsubscribe function
     */
    subscribe(id, callback) {
        if (typeof callback !== 'function') return () => {};

        if (!this._listeners.has(id)) {
            this._listeners.set(id, new Set());
        }
        this._listeners.get(id).add(callback);

        return () => {
            const set = this._listeners.get(id);
            if (set) {
                set.delete(callback);
                if (set.size === 0) this._listeners.delete(id);
            }
        };
    }

    /** Unsubscribe all callbacks for an id */
    unsubscribe(id) {
        this._listeners.delete(id);
    }

    /** Notify all subscribers */
    _notifyListeners(channel, payload) {
        for (const [, callbacks] of this._listeners) {
            for (const cb of callbacks) {
                try {
                    cb(payload);
                } catch (err) {
                    console.error('[RoleContext] Listener error:', err);
                }
            }
        }
    }

    // ─── INTERNAL HELPERS ─────────────────────────────────────────

    /**
     * Emit granular permission:granted / permission:revoked events
     * based on the diff between old and new permission sets.
     */
    _emitPermissionDiff(oldPerms, newPerms) {
        // Granted: in new but not in old
        for (const p of newPerms) {
            if (!oldPerms.has(p)) {
                this._eventBus.emit(RBAC_EVENTS.PERMISSION_GRANTED, { permission: p });
            }
        }
        // Revoked: in old but not in new
        for (const p of oldPerms) {
            if (!newPerms.has(p)) {
                this._eventBus.emit(RBAC_EVENTS.PERMISSION_REVOKED, { permission: p });
            }
        }
    }

    // ─── LIFECYCLE ────────────────────────────────────────────────

    /** Reset to initial state */
    reset() {
        this._role = null;
        this._permissions = Object.freeze(new Set());
        this._listeners.clear();
    }

    /** Destroy singleton */
    static destroy() {
        if (RoleContext._instance) {
            RoleContext._instance.reset();
            RoleContext._instance = null;
        }
    }
}

export { RoleContext, RBAC_EVENTS };
