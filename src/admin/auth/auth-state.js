/**
 * MIRA JEWELLERS — ADMIN AUTH STATE MACHINE
 * Phase 6.2 — Authentication State Manager
 *
 * Centralized authentication state with observer pattern.
 * All auth-dependent components subscribe to state transitions.
 *
 * States:
 *   UNAUTHENTICATED → AUTHENTICATING → AUTHENTICATED
 *   AUTHENTICATED → LOGGING_OUT → UNAUTHENTICATED
 *   UNAUTHENTICATED → SESSION_RESTORING → AUTHENTICATED | UNAUTHENTICATED
 *   AUTHENTICATED → SESSION_EXPIRED → UNAUTHENTICATED
 *   AUTHENTICATING → ERROR → UNAUTHENTICATED
 */

const AUTH_STATES = Object.freeze({
    UNAUTHENTICATED:   'UNAUTHENTICATED',
    AUTHENTICATING:    'AUTHENTICATING',
    AUTHENTICATED:     'AUTHENTICATED',
    SESSION_RESTORING: 'SESSION_RESTORING',
    SESSION_EXPIRED:   'SESSION_EXPIRED',
    LOGGING_OUT:       'LOGGING_OUT',
    ERROR:             'ERROR'
});

/** Valid transitions map — enforces FSM correctness */
const VALID_TRANSITIONS = Object.freeze({
    [AUTH_STATES.UNAUTHENTICATED]:   [AUTH_STATES.AUTHENTICATING, AUTH_STATES.SESSION_RESTORING],
    [AUTH_STATES.AUTHENTICATING]:     [AUTH_STATES.AUTHENTICATED, AUTH_STATES.ERROR, AUTH_STATES.UNAUTHENTICATED],
    [AUTH_STATES.AUTHENTICATED]:      [AUTH_STATES.LOGGING_OUT, AUTH_STATES.SESSION_EXPIRED],
    [AUTH_STATES.SESSION_RESTORING]:  [AUTH_STATES.AUTHENTICATED, AUTH_STATES.UNAUTHENTICATED, AUTH_STATES.ERROR],
    [AUTH_STATES.SESSION_EXPIRED]:    [AUTH_STATES.UNAUTHENTICATED, AUTH_STATES.AUTHENTICATING],
    [AUTH_STATES.LOGGING_OUT]:        [AUTH_STATES.UNAUTHENTICATED],
    [AUTH_STATES.ERROR]:              [AUTH_STATES.UNAUTHENTICATED, AUTH_STATES.AUTHENTICATING]
});

class AdminAuthState {
    static _instance = null;

    static getInstance() {
        if (!AdminAuthState._instance) {
            AdminAuthState._instance = new AdminAuthState();
        }
        return AdminAuthState._instance;
    }

    constructor() {
        if (AdminAuthState._instance) {
            throw new Error('AdminAuthState is a singleton. Use getInstance().');
        }

        this._state = AUTH_STATES.UNAUTHENTICATED;
        this._user = null;
        this._error = null;
        this._listeners = new Map();
        this._transitionLog = [];
    }

    /** Current auth state */
    get state() { return this._state; }

    /** Current authenticated user (or null) */
    get user() { return this._user ? { ...this._user } : null; }

    /** Last error (or null) */
    get error() { return this._error; }

    /** Whether user is authenticated */
    get isAuthenticated() { return this._state === AUTH_STATES.AUTHENTICATED; }

    /** Whether a session restore is in progress */
    get isRestoring() { return this._state === AUTH_STATES.SESSION_RESTORING; }

    /** Whether login is in progress */
    get isAuthenticating() { return this._state === AUTH_STATES.AUTHENTICATING; }

    /**
     * Transition to a new state with optional payload.
     * Enforces FSM transition rules.
     */
    transition(nextState, payload = {}) {
        const allowed = VALID_TRANSITIONS[this._state];
        if (!allowed || !allowed.includes(nextState)) {
            console.warn(
                `[AuthState] Invalid transition: ${this._state} → ${nextState}`
            );
            return false;
        }

        const prevState = this._state;
        this._state = nextState;

        // Apply payload
        if (payload.user !== undefined) this._user = payload.user;
        if (payload.error !== undefined) this._error = payload.error;

        // Clear user on unauthenticated states
        if (nextState === AUTH_STATES.UNAUTHENTICATED || nextState === AUTH_STATES.LOGGING_OUT) {
            this._user = null;
        }

        // Clear error on successful states
        if (nextState === AUTH_STATES.AUTHENTICATED || nextState === AUTH_STATES.UNAUTHENTICATED) {
            this._error = null;
        }

        // Log transition
        this._transitionLog.push({
            from: prevState,
            to: nextState,
            timestamp: Date.now()
        });

        // Keep log bounded
        if (this._transitionLog.length > 50) {
            this._transitionLog = this._transitionLog.slice(-30);
        }

        // Notify listeners
        this._notifyListeners(nextState, prevState, payload);

        return true;
    }

    /**
     * Subscribe to state changes.
     * @param {string} id — Unique subscriber identifier
     * @param {Function} callback — (nextState, prevState, payload) => void
     * @returns {Function} Unsubscribe function
     */
    subscribe(id, callback) {
        if (typeof callback !== 'function') return () => {};
        if (!this._listeners.has(id)) {
            this._listeners.set(id, new Set());
        }
        this._listeners.get(id).add(callback);
        return () => {
            const callbacks = this._listeners.get(id);
            if (callbacks) {
                callbacks.delete(callback);
                if (callbacks.size === 0) {
                    this._listeners.delete(id);
                }
            }
        };
    }

    /** Unsubscribe by id (removes all callbacks for this id) */
    unsubscribe(id) {
        this._listeners.delete(id);
    }

    /** Notify all subscribers */
    _notifyListeners(nextState, prevState, payload) {
        for (const [, callbacks] of this._listeners) {
            for (const callback of callbacks) {
                try {
                    callback(nextState, prevState, payload);
                } catch (err) {
                    console.error('[AuthState] Listener error:', err);
                }
            }
        }
    }

    /** Reset state machine (used in testing / cleanup) */
    reset() {
        this._state = AUTH_STATES.UNAUTHENTICATED;
        this._user = null;
        this._error = null;
        this._transitionLog = [];
    }

    /** Get transition history for debugging */
    getTransitionLog() {
        return [...this._transitionLog];
    }

    /** Destroy singleton (for cleanup) */
    static destroy() {
        if (AdminAuthState._instance) {
            AdminAuthState._instance._listeners.clear();
            AdminAuthState._instance._transitionLog = [];
            AdminAuthState._instance = null;
        }
    }
}

export { AdminAuthState, AUTH_STATES, VALID_TRANSITIONS };
