/**
 * MIRA JEWELLERS — PERMISSION ENGINE
 * Sprint 6.4 — Centralized Permission Resolver, Validator & Cache
 *
 * Responsibilities:
 *   - Resolve the full permission set for a given role
 *   - Validate individual and compound permission checks
 *   - Cache resolved permission sets for performance
 *   - Provide convenience helpers: hasPermission, hasAny, hasAll, canAccess
 *   - Configuration-driven — consumes RBAC definitions, never hardcodes
 *
 * Integration:
 *   Consumed by: RoleContext, RouteGuard, NavigationGuard, UIAccessLayer
 *   Depends on: rbac-definitions.js (pure data, no side effects)
 *
 * Does NOT:
 *   - Store current user role (that's RoleContext's job)
 *   - Mutate RBAC definitions
 *   - Access storage, network, or DOM
 *
 * Future: JWT claim extraction, Supabase role sync, dynamic permission grants.
 */

import {
    ROLES,
    ROLE_META,
    ROLE_PERMISSION_MATRIX,
    ROUTE_PERMISSIONS
} from './rbac-definitions.js';

class PermissionEngine {
    static _instance = null;

    static getInstance() {
        if (!PermissionEngine._instance) {
            PermissionEngine._instance = new PermissionEngine();
        }
        return PermissionEngine._instance;
    }

    constructor() {
        if (PermissionEngine._instance) {
            throw new Error('PermissionEngine is a singleton. Use getInstance().');
        }

        /**
         * Cache of resolved permission sets.
         * Key: role identifier string
         * Value: frozen Set<string> of permission strings
         * @type {Map<string, Set<string>>}
         */
        this._cache = new Map();
    }

    // ─── PERMISSION RESOLUTION ────────────────────────────────────

    /**
     * Resolve the full set of permissions for a role.
     * Returns a frozen Set<string> from the matrix, with caching.
     * @param {string} role — One of ROLES values
     * @returns {Set<string>} — Immutable permission set (empty if role unknown)
     */
    resolvePermissions(role) {
        if (!role) return Object.freeze(new Set());

        // Return cached result
        if (this._cache.has(role)) {
            return this._cache.get(role);
        }

        const permissions = ROLE_PERMISSION_MATRIX[role];
        if (!permissions) {
            const empty = Object.freeze(new Set());
            this._cache.set(role, empty);
            return empty;
        }

        // The matrix already contains frozen Sets — cache and return
        this._cache.set(role, permissions);
        return permissions;
    }

    /**
     * Get the permission required for a specific admin page/route.
     * @param {string} pageName — e.g. 'products', 'analytics'
     * @returns {string|null} — Permission string or null if no mapping
     */
    getRoutePermission(pageName) {
        return ROUTE_PERMISSIONS[pageName] || null;
    }

    // ─── PERMISSION VALIDATION ────────────────────────────────────

    /**
     * Check if a role has a specific permission.
     * @param {string} role
     * @param {string} permission
     * @returns {boolean}
     */
    hasPermission(role, permission) {
        if (!role || !permission) return false;
        const perms = this.resolvePermissions(role);
        return perms.has(permission);
    }

    /**
     * Check if a role has ANY of the given permissions (OR logic).
     * @param {string} role
     * @param {string[]} permissions
     * @returns {boolean}
     */
    hasAnyPermission(role, permissions) {
        if (!role || !permissions || permissions.length === 0) return false;
        const perms = this.resolvePermissions(role);
        return permissions.some(p => perms.has(p));
    }

    /**
     * Check if a role has ALL of the given permissions (AND logic).
     * @param {string} role
     * @param {string[]} permissions
     * @returns {boolean}
     */
    hasAllPermissions(role, permissions) {
        if (!role || !permissions || permissions.length === 0) return false;
        const perms = this.resolvePermissions(role);
        return permissions.every(p => perms.has(p));
    }

    /**
     * Check if a role can access a specific admin page/route.
     * Resolves the route → permission mapping automatically.
     * @param {string} role
     * @param {string} pageName — e.g. 'products', 'analytics'
     * @returns {boolean}
     */
    canAccess(role, pageName) {
        const permission = this.getRoutePermission(pageName);
        // If no permission mapped, deny by default (secure-by-default)
        if (!permission) return false;
        return this.hasPermission(role, permission);
    }

    // ─── ROLE QUERIES ─────────────────────────────────────────────

    /**
     * Check if a role identifier is valid (registered).
     * @param {string} role
     * @returns {boolean}
     */
    isValidRole(role) {
        return Object.values(ROLES).includes(role);
    }

    /**
     * Get metadata for a role.
     * @param {string} role
     * @returns {{ label: string, description: string, level: number }|null}
     */
    getRoleMeta(role) {
        return ROLE_META[role] || null;
    }

    /**
     * Get all registered roles as an array.
     * @returns {string[]}
     */
    getAllRoles() {
        return Object.values(ROLES);
    }

    /**
     * Get all registered permissions as an array.
     * @returns {string[]}
     */
    getAllPermissions() {
        // Import dynamically to avoid circular ref — but PERMISSIONS is already
        // included in ROLE_PERMISSION_MATRIX via rbac-definitions.
        // Flatten all Sets in the matrix to get unique permissions.
        const all = new Set();
        for (const perms of Object.values(ROLE_PERMISSION_MATRIX)) {
            for (const p of perms) {
                all.add(p);
            }
        }
        return Array.from(all);
    }

    /**
     * Compare two roles by access level.
     * @param {string} roleA
     * @param {string} roleB
     * @returns {number} — Positive if roleA > roleB, negative if less, 0 if equal
     */
    compareRoles(roleA, roleB) {
        const metaA = ROLE_META[roleA];
        const metaB = ROLE_META[roleB];
        return (metaA?.level || 0) - (metaB?.level || 0);
    }

    /**
     * Check if roleA has a higher access level than roleB.
     * Used for privilege escalation prevention.
     * @param {string} roleA
     * @param {string} roleB
     * @returns {boolean}
     */
    isHigherRole(roleA, roleB) {
        return this.compareRoles(roleA, roleB) > 0;
    }

    // ─── CACHE MANAGEMENT ─────────────────────────────────────────

    /**
     * Clear the permission cache.
     * Call when permissions are dynamically updated (future: admin UI).
     */
    clearCache() {
        this._cache.clear();
    }

    // ─── LIFECYCLE ────────────────────────────────────────────────

    /** Destroy singleton */
    static destroy() {
        if (PermissionEngine._instance) {
            PermissionEngine._instance._cache.clear();
            PermissionEngine._instance = null;
        }
    }
}

export { PermissionEngine };
