/**
 * MIRA JEWELLERS — AUTH PROVIDER ADAPTER
 * Phase 6.2 — Provider-Agnostic Authentication Interface
 *
 * Adapter pattern: All UI components call this interface.
 * The concrete provider can be swapped without touching UI.
 *
 * Built-in providers:
 *   - LocalAuthProvider (default, for development & demo)
 *
 * Future providers (drop-in replacements):
 *   - SupabaseAuthProvider
 *   - FirebaseAuthProvider
 *   - CustomBackendAuthProvider
 *   - OAuth2Provider
 */

/**
 * Abstract Auth Provider Interface.
 * All concrete providers must implement these methods.
 */
class AuthProviderInterface {
    /** @returns {Promise<{ success, user, token, error? }>} */
    async login(email, password) { throw new Error('Not implemented'); }

    /** @returns {Promise<{ success }>} */
    async logout() { throw new Error('Not implemented'); }

    /** @returns {Promise<{ valid, user?, token? }>} */
    async validateSession(tokenEnvelope) { throw new Error('Not implemented'); }

    /** @returns {Promise<{ success, token? }>} */
    async refreshToken(refreshToken) { throw new Error('Not implemented'); }

    /** @returns {Promise<{ success }>} */
    async requestPasswordReset(email) { throw new Error('Not implemented'); }

    /** Provider name identifier */
    get name() { return 'abstract'; }
}


/**
 * LOCAL AUTH PROVIDER
 * Development & demo authentication using hardcoded admin credentials.
 * Simulates real auth flow with async delays for realistic UX testing.
 *
 * IMPORTANT: Replace with SupabaseAuthProvider in production sprint.
 */
class LocalAuthProvider extends AuthProviderInterface {

    constructor() {
        super();

        // Demo admin credentials — replace with real provider in production
        this._adminCredentials = {
            email: 'admin@mirajewellers.com',
            password: 'MiraAdmin2026!'
        };

        // Simulated network latency range (ms)
        this._minDelay = 600;
        this._maxDelay = 1200;
    }

    get name() { return 'local'; }

    /** Simulate async network call */
    _simulateDelay() {
        const delay = this._minDelay + Math.random() * (this._maxDelay - this._minDelay);
        return new Promise(resolve => setTimeout(resolve, delay));
    }

    /** Generate a pseudo-random token (NOT cryptographically secure — demo only) */
    _generateToken() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let token = 'mira_local_';
        for (let i = 0; i < 48; i++) {
            token += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return token;
    }

    async login(email, password) {
        await this._simulateDelay();

        // Input validation
        if (!email || !password) {
            return {
                success: false,
                user: null,
                token: null,
                error: 'Email and password are required.'
            };
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Credential check
        if (
            normalizedEmail !== this._adminCredentials.email ||
            password !== this._adminCredentials.password
        ) {
            return {
                success: false,
                user: null,
                token: null,
                error: 'Invalid email or password.'
            };
        }

        // Successful auth
        const accessToken = this._generateToken();
        const now = Date.now();

        return {
            success: true,
            user: {
                id: 'admin-001',
                email: normalizedEmail,
                displayName: 'Administrator',
                role: 'admin',
                avatar: null,
                lastLogin: new Date(now).toISOString()
            },
            token: {
                accessToken: accessToken,
                refreshToken: this._generateToken(),
                expiresAt: now + (24 * 60 * 60 * 1000),
                type: 'bearer'
            },
            error: null
        };
    }

    async logout() {
        await this._simulateDelay();
        return { success: true };
    }

    async validateSession(tokenEnvelope) {
        // For local provider: just check token existence and expiry
        if (!tokenEnvelope || !tokenEnvelope.accessToken) {
            return { valid: false, user: null, token: null };
        }

        // Check expiration
        if (tokenEnvelope.expiresAt && Date.now() > tokenEnvelope.expiresAt) {
            return { valid: false, user: null, token: null };
        }

        // Token is valid — return cached user info
        return {
            valid: true,
            user: {
                id: 'admin-001',
                email: this._adminCredentials.email,
                displayName: 'Administrator',
                role: 'admin',
                avatar: null,
                lastLogin: new Date(tokenEnvelope.issuedAt || Date.now()).toISOString()
            },
            token: tokenEnvelope
        };
    }

    async refreshToken(refreshToken) {
        await this._simulateDelay();

        if (!refreshToken) {
            return { success: false, token: null };
        }

        // Generate fresh access token
        return {
            success: true,
            token: {
                accessToken: this._generateToken(),
                refreshToken: refreshToken,
                expiresAt: Date.now() + (24 * 60 * 60 * 1000),
                type: 'bearer'
            }
        };
    }

    async requestPasswordReset(email) {
        await this._simulateDelay();

        // In local mode, just acknowledge the request
        return { success: true };
    }
}


/**
 * Auth Provider Registry — manages the active provider.
 */
let _activeProvider = null;

function setAuthProvider(provider) {
    if (!(provider instanceof AuthProviderInterface)) {
        throw new TypeError('Auth provider must extend AuthProviderInterface.');
    }
    _activeProvider = provider;
}

function getAuthProvider() {
    if (!_activeProvider) {
        // Default to local provider
        _activeProvider = new LocalAuthProvider();
    }
    return _activeProvider;
}

export {
    AuthProviderInterface,
    LocalAuthProvider,
    setAuthProvider,
    getAuthProvider
};
