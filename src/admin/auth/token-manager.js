/**
 * MIRA JEWELLERS — TOKEN MANAGER
 * Phase 6.2 — Centralized Token Lifecycle
 *
 * Responsibilities:
 *   - Store / Read / Validate / Refresh / Delete tokens
 *   - Token expiration detection
 *   - Future JWT & Supabase Auth token ready
 *   - Provider-agnostic token envelope
 *
 * Token Envelope:
 *   { accessToken, refreshToken?, expiresAt, issuedAt, type }
 */

import { getPersistentStorage, getSessionStorage } from './secure-storage.js';

const TOKEN_KEY = 'auth_token';
const REFRESH_KEY = 'auth_refresh';

/** Default session duration: 24 hours */
const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000;

/** Remember-me session duration: 30 days */
const REMEMBER_TTL_MS = 30 * 24 * 60 * 60 * 1000;

class TokenManager {
    static _instance = null;

    static getInstance() {
        if (!TokenManager._instance) {
            TokenManager._instance = new TokenManager();
        }
        return TokenManager._instance;
    }

    constructor() {
        if (TokenManager._instance) {
            throw new Error('TokenManager is a singleton. Use getInstance().');
        }
        this._persistent = getPersistentStorage();
        this._session = getSessionStorage();
    }

    /**
     * Store a token envelope.
     * @param {Object} tokenData — { accessToken, refreshToken?, expiresAt?, type? }
     * @param {boolean} remember — Use persistent vs session storage
     */
    storeToken(tokenData, remember = false) {
        const envelope = {
            accessToken: tokenData.accessToken,
            refreshToken: tokenData.refreshToken || null,
            expiresAt: tokenData.expiresAt || (Date.now() + DEFAULT_TTL_MS),
            issuedAt: Date.now(),
            type: tokenData.type || 'bearer'
        };

        const ttl = remember ? REMEMBER_TTL_MS : DEFAULT_TTL_MS;
        const storage = remember ? this._persistent : this._session;

        storage.set(TOKEN_KEY, envelope, ttl);

        if (envelope.refreshToken) {
            // Refresh tokens always use persistent storage with longer TTL
            this._persistent.set(REFRESH_KEY, {
                token: envelope.refreshToken,
                issuedAt: Date.now()
            }, REMEMBER_TTL_MS);
        }

        // Store remember preference
        this._persistent.set('auth_remember', remember, REMEMBER_TTL_MS);
    }

    /**
     * Read the current token envelope.
     * @returns {Object|null}
     */
    getToken() {
        // Check session first, then persistent
        let envelope = this._session.get(TOKEN_KEY);
        if (!envelope) {
            envelope = this._persistent.get(TOKEN_KEY);
        }
        return envelope || null;
    }

    /**
     * Get the raw access token string.
     * @returns {string|null}
     */
    getAccessToken() {
        const envelope = this.getToken();
        return envelope ? envelope.accessToken : null;
    }

    /**
     * Get the refresh token if available.
     * @returns {string|null}
     */
    getRefreshToken() {
        const data = this._persistent.get(REFRESH_KEY);
        return data ? data.token : null;
    }

    /**
     * Check if current token is valid (exists and not expired).
     * @returns {boolean}
     */
    isTokenValid() {
        const envelope = this.getToken();
        if (!envelope) return false;
        if (!envelope.accessToken) return false;
        if (envelope.expiresAt && Date.now() > envelope.expiresAt) return false;
        return true;
    }

    /**
     * Check if token is expired.
     * @returns {boolean}
     */
    isTokenExpired() {
        const envelope = this.getToken();
        if (!envelope) return true;
        if (envelope.expiresAt && Date.now() > envelope.expiresAt) return true;
        return false;
    }

    /**
     * Get milliseconds until expiration.
     * @returns {number} — ms remaining, 0 if expired or no token
     */
    getTimeToExpiry() {
        const envelope = this.getToken();
        if (!envelope || !envelope.expiresAt) return 0;
        const remaining = envelope.expiresAt - Date.now();
        return Math.max(0, remaining);
    }

    /**
     * Check if "Remember Me" was selected.
     * @returns {boolean}
     */
    wasRemembered() {
        return this._persistent.get('auth_remember') === true;
    }

    /**
     * Update the access token (e.g., after refresh).
     * @param {string} newAccessToken
     * @param {number|null} newExpiresAt
     */
    refreshAccessToken(newAccessToken, newExpiresAt = null) {
        const current = this.getToken();
        if (!current) return false;

        const remember = this.wasRemembered();
        this.storeToken({
            accessToken: newAccessToken,
            refreshToken: current.refreshToken,
            expiresAt: newExpiresAt || (Date.now() + DEFAULT_TTL_MS),
            type: current.type
        }, remember);

        return true;
    }

    /**
     * Delete all tokens and auth-related storage.
     */
    deleteToken() {
        this._session.remove(TOKEN_KEY);
        this._persistent.remove(TOKEN_KEY);
        this._persistent.remove(REFRESH_KEY);
        this._persistent.remove('auth_remember');
    }

    /**
     * Full cleanup — wipe all auth data from all storage backends.
     */
    purgeAll() {
        this.deleteToken();
        this._session.remove('auth_user');
        this._persistent.remove('auth_user');
    }

    /** Destroy singleton */
    static destroy() {
        if (TokenManager._instance) {
            TokenManager._instance = null;
        }
    }
}

export { TokenManager, DEFAULT_TTL_MS, REMEMBER_TTL_MS };
