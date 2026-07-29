/**
 * MIRA JEWELLERS — SESSION MANAGER
 * Phase 6.2 — Centralized Session Lifecycle
 *
 * Orchestrates the full session lifecycle:
 *   - Login (create session)
 *   - Restore session from storage
 *   - Validate active session
 *   - Refresh expiring tokens
 *   - Logout (destroy session)
 *   - Auto-login (remember me)
 *   - Session expiration handling
 *
 * Coordinates: AuthState ↔ TokenManager ↔ AuthProvider ↔ SecureStorage
 */

import { AdminAuthState, AUTH_STATES } from './auth-state.js';
import { TokenManager } from './token-manager.js';
import { getAuthProvider } from './auth-provider.js';
import { getPersistentStorage, getSessionStorage } from './secure-storage.js';

import { AppConstants } from '../../config/index.js';

const USER_KEY = AppConstants.STORAGE_KEYS.SESSION;

class SessionManager {
    static _instance = null;

    static getInstance() {
        if (!SessionManager._instance) {
            SessionManager._instance = new SessionManager();
        }
        return SessionManager._instance;
    }

    constructor() {
        if (SessionManager._instance) {
            throw new Error('SessionManager is a singleton. Use getInstance().');
        }

        this._authState = AdminAuthState.getInstance();
        this._tokenManager = TokenManager.getInstance();
        this._persistent = getPersistentStorage();
        this._session = getSessionStorage();
        this._expiryTimer = null;
        this._refreshTimer = null;
        this._refreshPromise = null;
    }

    /**
     * LOGIN — Create a new session.
     * @param {string} email
     * @param {string} password
     * @param {boolean} remember — Keep session across browser restarts
     * @returns {Promise<{ success, error? }>}
     */
    async login(email, password, remember = false) {
        // Transition to AUTHENTICATING
        this._authState.transition(AUTH_STATES.AUTHENTICATING);

        try {
            const provider = getAuthProvider();
            const result = await provider.login(email, password);

            if (!result.success) {
                this._authState.transition(AUTH_STATES.ERROR, {
                    error: result.error || 'Authentication failed.'
                });
                // Immediately transition back to unauthenticated after error
                this._authState.transition(AUTH_STATES.UNAUTHENTICATED);
                return { success: false, error: result.error };
            }

            // Store token
            this._tokenManager.storeToken(result.token, remember);

            // Store user data
            const storage = remember ? this._persistent : this._session;
            storage.set(USER_KEY, result.user, remember ? (30 * 24 * 60 * 60 * 1000) : null);

            // Schedule expiry/refresh timers
            this._scheduleTokenTimers();

            // Transition to AUTHENTICATED
            this._authState.transition(AUTH_STATES.AUTHENTICATED, {
                user: result.user
            });

            return { success: true };

        } catch (err) {
            console.error('[SessionManager] Login error:', err);
            this._authState.transition(AUTH_STATES.ERROR, {
                error: 'An unexpected error occurred. Please try again.'
            });
            this._authState.transition(AUTH_STATES.UNAUTHENTICATED);
            return { success: false, error: 'An unexpected error occurred.' };
        }
    }

    /**
     * LOGOUT — Destroy the current session.
     * @returns {Promise<void>}
     */
    async logout() {
        this._authState.transition(AUTH_STATES.LOGGING_OUT);

        // Clear timers
        this._clearTimers();

        try {
            const provider = getAuthProvider();
            await provider.logout();
        } catch (_) {
            // Logout must succeed regardless of provider errors
        }

        // Purge all tokens and user data
        this._tokenManager.purgeAll();
        this._session.remove(USER_KEY);
        this._persistent.remove(USER_KEY);

        // Transition to UNAUTHENTICATED
        this._authState.transition(AUTH_STATES.UNAUTHENTICATED);
    }

    /**
     * RESTORE SESSION — Attempt to restore an existing session from storage.
     * Called on page load / browser refresh.
     * @returns {Promise<boolean>} — true if session was restored
     */
    async restoreSession() {
        // Check if there's a stored token
        const tokenEnvelope = this._tokenManager.getToken();

        if (!tokenEnvelope) {
            // No stored session — stay unauthenticated
            return false;
        }

        this._authState.transition(AUTH_STATES.SESSION_RESTORING);

        try {
            // Validate with provider
            const provider = getAuthProvider();
            const validation = await provider.validateSession(tokenEnvelope);

            if (!validation.valid) {
                // Token invalid — try refresh
                const refreshed = await this._attemptTokenRefresh();
                if (!refreshed) {
                    this._tokenManager.purgeAll();
                    this._session.remove(USER_KEY);
                    this._persistent.remove(USER_KEY);
                    this._authState.transition(AUTH_STATES.UNAUTHENTICATED);
                    return false;
                }
            }

            // Restore user data
            const user = validation.user || this._getStoredUser();
            if (!user) {
                this._tokenManager.purgeAll();
                this._authState.transition(AUTH_STATES.UNAUTHENTICATED);
                return false;
            }

            // Schedule timers
            this._scheduleTokenTimers();

            // Transition to AUTHENTICATED
            this._authState.transition(AUTH_STATES.AUTHENTICATED, { user });
            return true;

        } catch (err) {
            console.error('[SessionManager] Session restore error:', err);
            this._tokenManager.purgeAll();
            this._authState.transition(AUTH_STATES.UNAUTHENTICATED);
            return false;
        }
    }

    /**
     * Attempt to refresh the access token using the refresh token.
     * @returns {Promise<boolean>}
     */
    async _attemptTokenRefresh() {
        if (this._refreshPromise) {
            return this._refreshPromise;
        }

        const refreshToken = this._tokenManager.getRefreshToken();
        if (!refreshToken) return false;

        this._refreshPromise = (async () => {
            try {
                const provider = getAuthProvider();
                const result = await provider.refreshToken(refreshToken);

                if (result.success && result.token) {
                    const remember = this._tokenManager.wasRemembered();
                    this._tokenManager.storeToken(result.token, remember);
                    return true;
                }
            } catch (_) {
                // Refresh failed
            } finally {
                this._refreshPromise = null;
            }
            return false;
        })();

        return this._refreshPromise;
    }

    /**
     * Get stored user from storage.
     */
    _getStoredUser() {
        let user = this._session.get(USER_KEY);
        if (!user) user = this._persistent.get(USER_KEY);
        return user;
    }

    /**
     * Get the current authenticated user.
     */
    getUser() {
        return this._authState.user || this._getStoredUser();
    }

    /**
     * Check if there is an active, valid session.
     */
    isAuthenticated() {
        return this._authState.isAuthenticated && this._tokenManager.isTokenValid();
    }

    /**
     * Schedule token expiry and refresh timers.
     */
    _scheduleTokenTimers() {
        this._clearTimers();

        const timeToExpiry = this._tokenManager.getTimeToExpiry();
        if (timeToExpiry <= 0) return;

        // Schedule token refresh 5 minutes before expiry
        const refreshIn = Math.max(0, timeToExpiry - (5 * 60 * 1000));
        if (refreshIn > 0) {
            this._refreshTimer = setTimeout(() => {
                this._handleTokenRefresh();
            }, refreshIn);
        }

        // Schedule expiry handler
        this._expiryTimer = setTimeout(() => {
            this._handleSessionExpired();
        }, timeToExpiry);
    }

    /**
     * Handle token refresh when approaching expiry.
     */
    async _handleTokenRefresh() {
        const refreshed = await this._attemptTokenRefresh();
        if (refreshed) {
            this._scheduleTokenTimers();
        }
    }

    /**
     * Handle session expiration.
     */
    _handleSessionExpired() {
        this._clearTimers();

        if (this._authState.isAuthenticated) {
            this._authState.transition(AUTH_STATES.SESSION_EXPIRED);
            this._tokenManager.purgeAll();
            this._session.remove(USER_KEY);
            this._persistent.remove(USER_KEY);
            this._authState.transition(AUTH_STATES.UNAUTHENTICATED);
        }
    }

    /**
     * Clear all scheduled timers.
     */
    _clearTimers() {
        if (this._expiryTimer) {
            clearTimeout(this._expiryTimer);
            this._expiryTimer = null;
        }
        if (this._refreshTimer) {
            clearTimeout(this._refreshTimer);
            this._refreshTimer = null;
        }
    }

    /** Destroy singleton and clean up */
    static destroy() {
        if (SessionManager._instance) {
            SessionManager._instance._clearTimers();
            SessionManager._instance = null;
        }
    }
}

export { SessionManager };
