/**
 * MIRA JEWELLERS — SESSION EVENT BUS
 * Phase 6.3 — Internal Session Event Layer
 *
 * Bridges the existing AdminAuthState observer system with a
 * clean, named-event interface for session lifecycle consumers.
 *
 * Events:
 *   session:restored     — Session successfully restored from storage
 *   session:validated     — Active session passed validation
 *   session:expired       — Session token expired
 *   session:logout        — User initiated logout
 *   session:unauthorized  — Access denied to a protected resource
 *   session:accessGranted — Authentication verified, access permitted
 *   session:accessDenied  — Authentication failed or missing
 *
 * Integration:
 *   Subscribes to AdminAuthState as a read-only consumer.
 *   Does NOT modify AuthState, TokenManager, or SessionManager.
 *
 * Future: Supabase Auth events, RBAC permission events, multi-admin events.
 */

import { AdminAuthState, AUTH_STATES } from './auth-state.js';

/**
 * Frozen enum of all session event names.
 * Consumers import this to avoid magic strings.
 */
const SESSION_EVENTS = Object.freeze({
    RESTORED:       'session:restored',
    VALIDATED:      'session:validated',
    EXPIRED:        'session:expired',
    LOGOUT:         'session:logout',
    UNAUTHORIZED:   'session:unauthorized',
    ACCESS_GRANTED: 'session:accessGranted',
    ACCESS_DENIED:  'session:accessDenied'
});

class SessionEventBus {
    static _instance = null;

    static getInstance() {
        if (!SessionEventBus._instance) {
            SessionEventBus._instance = new SessionEventBus();
        }
        return SessionEventBus._instance;
    }

    constructor() {
        if (SessionEventBus._instance) {
            throw new Error('SessionEventBus is a singleton. Use getInstance().');
        }

        /** @type {Map<string, Set<Function>>} */
        this._handlers = new Map();

        /** Tracks whether we've bound to AuthState */
        this._boundToAuthState = false;

        /** Unsubscribe handle from AdminAuthState */
        this._unsubscribe = null;
    }

    /**
     * Bind to the existing AdminAuthState observer system.
     * Translates FSM transitions into named session events.
     * Idempotent — safe to call multiple times.
     */
    bindToAuthState() {
        if (this._boundToAuthState) return;

        const authState = AdminAuthState.getInstance();

        this._unsubscribe = authState.subscribe('session-events', (nextState, prevState, payload) => {
            // SESSION_RESTORING → AUTHENTICATED = restored
            if (nextState === AUTH_STATES.AUTHENTICATED && prevState === AUTH_STATES.SESSION_RESTORING) {
                this.emit(SESSION_EVENTS.RESTORED, { user: payload?.user || null });
            }

            // AUTHENTICATING → AUTHENTICATED = validated (fresh login)
            if (nextState === AUTH_STATES.AUTHENTICATED && prevState === AUTH_STATES.AUTHENTICATING) {
                this.emit(SESSION_EVENTS.VALIDATED, { user: payload?.user || null });
            }

            // Any → AUTHENTICATED = access granted
            if (nextState === AUTH_STATES.AUTHENTICATED) {
                this.emit(SESSION_EVENTS.ACCESS_GRANTED, { user: payload?.user || null });
            }

            // AUTHENTICATED → SESSION_EXPIRED
            if (nextState === AUTH_STATES.SESSION_EXPIRED) {
                this.emit(SESSION_EVENTS.EXPIRED, {});
            }

            // AUTHENTICATED → LOGGING_OUT
            if (nextState === AUTH_STATES.LOGGING_OUT) {
                this.emit(SESSION_EVENTS.LOGOUT, {});
            }

            // Transitions to UNAUTHENTICATED from auth-required states
            if (nextState === AUTH_STATES.UNAUTHENTICATED) {
                if (prevState === AUTH_STATES.ERROR || prevState === AUTH_STATES.SESSION_RESTORING) {
                    this.emit(SESSION_EVENTS.ACCESS_DENIED, { reason: prevState });
                }
            }
        });

        this._boundToAuthState = true;
    }

    /**
     * Subscribe to a session event.
     * @param {string} event — One of SESSION_EVENTS values
     * @param {Function} handler — (payload) => void
     * @returns {Function} Unsubscribe function
     */
    on(event, handler) {
        if (typeof handler !== 'function') return () => {};

        if (!this._handlers.has(event)) {
            this._handlers.set(event, new Set());
        }
        this._handlers.get(event).add(handler);

        return () => {
            const set = this._handlers.get(event);
            if (set) {
                set.delete(handler);
                if (set.size === 0) {
                    this._handlers.delete(event);
                }
            }
        };
    }

    /**
     * Subscribe to a session event — fires only once then auto-unsubscribes.
     * @param {string} event
     * @param {Function} handler
     * @returns {Function} Unsubscribe function (can cancel before it fires)
     */
    once(event, handler) {
        const unsubscribe = this.on(event, (payload) => {
            unsubscribe();
            handler(payload);
        });
        return unsubscribe;
    }

    /**
     * Emit a session event to all registered handlers.
     * @param {string} event
     * @param {Object} payload
     */
    emit(event, payload = {}) {
        const handlers = this._handlers.get(event);
        if (!handlers) return;

        for (const handler of handlers) {
            try {
                handler(payload);
            } catch (err) {
                console.error(`[SessionEventBus] Handler error for "${event}":`, err);
            }
        }
    }

    /**
     * Remove all handlers for a specific event.
     * @param {string} event
     */
    off(event) {
        this._handlers.delete(event);
    }

    /**
     * Remove all handlers and unbind from AuthState.
     */
    destroy() {
        this._handlers.clear();
        if (this._unsubscribe) {
            this._unsubscribe();
            this._unsubscribe = null;
        }
        this._boundToAuthState = false;
    }

    /** Destroy singleton */
    static destroy() {
        if (SessionEventBus._instance) {
            SessionEventBus._instance.destroy();
            SessionEventBus._instance = null;
        }
    }
}

export { SessionEventBus, SESSION_EVENTS };
