/**
 * MIRA JEWELLERS — ROUTE GUARD
 * Phase 6.4 — Protected Route Engine with RBAC Integration
 *
 * Guards ALL /admin routes.
 * Redirects unauthenticated users to the login screen.
 * Validates RBAC permissions before granting page access.
 * Restores session on page load before allowing access.
 * Public website routes are completely unaffected.
 *
 * Capabilities:
 *   - Route classification (public / protected)
 *   - Access validation via SessionManager + RoleContext
 *   - RBAC permission checks on every navigation
 *   - Deep link preservation & restoration
 *   - Navigation interception for sidebar links
 *   - Browser back/forward protection after logout
 *   - Session expiry detection via AuthState subscription
 *   - Session event emission via SessionEventBus
 *   - Idempotent initialization (safe to call multiple times)
 *
 * Future: permission-based route restrictions, multi-admin.
 */

import { AdminAuthState, AUTH_STATES } from './auth-state.js';
import { SessionManager } from './session-manager.js';
import { AUTH_CONFIG } from './auth-config.js';
import { SessionEventBus, SESSION_EVENTS } from './session-events.js';
import { RoleContext, RBAC_EVENTS } from '../rbac/role-context.js';

class AdminRouteGuard {
    static _instance = null;

    static getInstance() {
        if (!AdminRouteGuard._instance) {
            AdminRouteGuard._instance = new AdminRouteGuard();
        }
        return AdminRouteGuard._instance;
    }

    constructor() {
        if (AdminRouteGuard._instance) {
            throw new Error('AdminRouteGuard is a singleton. Use getInstance().');
        }

        this._authState = AdminAuthState.getInstance();
        this._sessionManager = SessionManager.getInstance();
        this._eventBus = SessionEventBus.getInstance();
        this._roleContext = RoleContext.getInstance();
        this._initialized = false;

        /** Callbacks for UI layer */
        this._onRequireLogin = null;
        this._onAccessGranted = null;
        this._onSessionExpired = null;

        /** Stores the intended deep link path when user is redirected to login */
        this._pendingDeepLink = null;

        /** Tracks whether auth state subscription is active */
        this._authStateSubscribed = false;

        /** Tracks whether visibility listener is bound */
        this._visibilityBound = false;
    }

    /**
     * Register UI callbacks.
     * @param {Object} callbacks — { onRequireLogin, onAccessGranted, onSessionExpired }
     */
    setCallbacks(callbacks) {
        if (callbacks.onRequireLogin) this._onRequireLogin = callbacks.onRequireLogin;
        if (callbacks.onAccessGranted) this._onAccessGranted = callbacks.onAccessGranted;
        if (callbacks.onSessionExpired) this._onSessionExpired = callbacks.onSessionExpired;
    }

    /**
     * Initialize the guard — run on page load.
     * Attempts session restore and determines initial view.
     * Captures the current URL as a deep link if user is not authenticated.
     * Idempotent — safe to call multiple times.
     * @returns {Promise<boolean>} — true if authenticated
     */
    async initialize() {
        if (this._initialized) return this._authState.isAuthenticated;

        // Bind session event bus to AuthState (idempotent)
        this._eventBus.bindToAuthState();

        // Subscribe to auth state changes for session expiry and logout handling
        this._subscribeToAuthState();

        // Bind visibility change handler for tab-return validation
        this._bindVisibilityHandler();

        // Capture current path as potential deep link before session check
        this._captureDeepLink();

        // Attempt session restore
        const restored = await this._sessionManager.restoreSession();
        this._initialized = true;

        if (restored) {
            // Session valid — grant access
            this._grantAccess(this._authState.user);
            return true;
        } else {
            // No valid session — require login
            this._denyAccess();
            return false;
        }
    }

    /**
     * Handle successful login completion.
     * Invoked when user logs in successfully via login view.
     * Restores pending deep link if one was captured.
     * @param {Object} [user]
     */
    handleLoginSuccess(user) {
        this._grantAccess(user || this._authState.user);
    }

    /**
     * Check if a given route path requires authentication.
     * Uses prefix matching — any path starting with /admin is protected.
     * @param {string} route
     * @returns {boolean}
     */
    isRouteProtected(route) {
        if (!route) return false;
        const normalized = route.split('?')[0].split('#')[0];

        // Check explicit protected routes
        const explicitMatch = AUTH_CONFIG.protectedRoutes.some(pattern => {
            if (pattern === normalized) return true;
            if (pattern.endsWith('/') && normalized.startsWith(pattern)) return true;
            if (normalized.startsWith(pattern + '/')) return true;
            return false;
        });

        if (explicitMatch) return true;

        // Fallback: any route under /admin is protected
        const adminPrefix = AUTH_CONFIG.adminPrefix || '/admin';
        if (normalized === adminPrefix || normalized.startsWith(adminPrefix + '/')) {
            return true;
        }

        return false;
    }

    /**
     * Check if current session is authorized.
     * Called by admin routing before page transitions.
     * @returns {boolean}
     */
    isAuthorized() {
        return this._sessionManager.isAuthenticated();
    }

    /**
     * Handle navigation attempt — gate check.
     * @param {string} targetPage — The admin page being navigated to
     * @returns {boolean} — true if navigation allowed
     */
    canNavigate(targetPage) {
        // Build the full path for route protection check
        const adminPrefix = AUTH_CONFIG.adminPrefix || '/admin';
        const fullPath = targetPage === 'dashboard'
            ? adminPrefix
            : `${adminPrefix}/${targetPage}`;

        if (!this.isRouteProtected(fullPath)) {
            return true;
        }

        // Gate 1: Authentication — is the session valid?
        if (!this._sessionManager.isAuthenticated()) {
            this._eventBus.emit(SESSION_EVENTS.UNAUTHORIZED, {
                route: fullPath,
                reason: 'unauthenticated'
            });

            if (this._onRequireLogin) this._onRequireLogin();
            return false;
        }

        // Gate 2: Authorization — does the user's role permit this page?
        if (this._roleContext.hasRole && !this._roleContext.canView(targetPage)) {
            this._eventBus.emit(RBAC_EVENTS.ACCESS_DENIED, {
                role: this._roleContext.role,
                page: targetPage,
                reason: 'insufficient_permissions'
            });
            return false;
        }

        return true;
    }

    /**
     * Get the pending deep link path and clear it.
     * @returns {string|null} — The page name from the deep link, or null
     */
    consumeDeepLink() {
        const link = this._pendingDeepLink;
        this._pendingDeepLink = null;
        return link;
    }

    /**
     * Get the current pending deep link without consuming it.
     * @returns {string|null}
     */
    getPendingDeepLink() {
        return this._pendingDeepLink;
    }

    // ─── INTERNAL METHODS ─────────────────────────────────────────

    /**
     * Grant access — notify UI and emit session event.
     * @param {Object} user
     */
    _grantAccess(user) {
        if (this._onAccessGranted) {
            this._onAccessGranted(user);
        }
        this._eventBus.emit(SESSION_EVENTS.ACCESS_GRANTED, { user });
    }

    /**
     * Deny access — show login screen and emit session event.
     */
    _denyAccess() {
        if (this._onRequireLogin) {
            this._onRequireLogin();
        }
        this._eventBus.emit(SESSION_EVENTS.ACCESS_DENIED, { reason: 'no_session' });
    }

    /**
     * Capture the current URL path as a deep link if it's a protected admin route.
     * This preserves the user's intended destination across the login flow.
     */
    _captureDeepLink() {
        const path = window.location.pathname;
        if (this.isRouteProtected(path)) {
            const adminPrefix = AUTH_CONFIG.adminPrefix || '/admin';
            // Extract page name from path: /admin/products → products
            const pageName = path.replace(new RegExp(`^${adminPrefix}/?`), '').replace(/\/$/, '') || null;
            // Only store non-dashboard deep links (dashboard is the default)
            if (pageName && pageName !== 'dashboard') {
                this._pendingDeepLink = pageName;
            }
        }
    }

    /**
     * Subscribe to AdminAuthState for session lifecycle events.
     * Idempotent — only subscribes once.
     */
    _subscribeToAuthState() {
        if (this._authStateSubscribed) return;

        this._authState.subscribe('route-guard', (nextState, prevState) => {
            // Session expired while authenticated
            if (nextState === AUTH_STATES.SESSION_EXPIRED) {
                this._handleSessionExpired();
            }

            // Logout completed
            if (nextState === AUTH_STATES.UNAUTHENTICATED && prevState === AUTH_STATES.LOGGING_OUT) {
                this._handleLogoutComplete();
            }
        });

        this._authStateSubscribed = true;
    }

    /**
     * Bind a visibility change handler that validates the session when the user
     * returns to the tab. This catches scenarios where the session expired
     * while the tab was backgrounded.
     * Idempotent — only binds once.
     */
    _bindVisibilityHandler() {
        if (this._visibilityBound) return;

        this._onVisibilityChange = () => {
            if (document.visibilityState === 'visible' && this._initialized) {
                // If we believe we're authenticated but token is invalid, expire
                if (this._authState.isAuthenticated && !this._sessionManager.isAuthenticated()) {
                    this._handleSessionExpired();
                }
            }
        };

        document.addEventListener('visibilitychange', this._onVisibilityChange);
        this._visibilityBound = true;
    }

    /**
     * Handle session expiration.
     */
    _handleSessionExpired() {
        if (this._onSessionExpired) {
            this._onSessionExpired();
        } else if (this._onRequireLogin) {
            this._onRequireLogin();
        }
    }

    /**
     * Handle successful logout — redirect to login and sanitize history.
     */
    _handleLogoutComplete() {
        if (this._onRequireLogin) {
            this._onRequireLogin();
        }

        // Prevent back-navigation to authenticated pages by resetting history state
        const adminPrefix = AUTH_CONFIG.adminPrefix || '/admin';
        window.history.replaceState(null, '', adminPrefix);
    }

    /** Destroy singleton and clean up all subscriptions */
    static destroy() {
        if (AdminRouteGuard._instance) {
            const instance = AdminRouteGuard._instance;

            // Unsubscribe from AuthState
            const state = AdminAuthState.getInstance();
            state.unsubscribe('route-guard');
            instance._authStateSubscribed = false;

            // Remove visibility listener
            if (instance._onVisibilityChange) {
                document.removeEventListener('visibilitychange', instance._onVisibilityChange);
                instance._onVisibilityChange = null;
                instance._visibilityBound = false;
            }

            // Clear references
            instance._onRequireLogin = null;
            instance._onAccessGranted = null;
            instance._onSessionExpired = null;
            instance._pendingDeepLink = null;

            AdminRouteGuard._instance = null;
        }
    }
}

export { AdminRouteGuard };
