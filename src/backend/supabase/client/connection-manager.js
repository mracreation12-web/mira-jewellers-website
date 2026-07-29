/**
 * MIRA JEWELLERS — CONNECTION LIFECYCLE MANAGER
 * Sprint 6.7.4 — Online/Offline listeners & Reconnection loops
 */

import { AppConfig } from '../../../config/index.js';
import { ConnectionError } from '../utils/supabase-errors.js';

class ConnectionManager {
    static _instance = null;

    static getInstance() {
        if (!ConnectionManager._instance) {
            ConnectionManager._instance = new ConnectionManager();
        }
        return ConnectionManager._instance;
    }

    constructor() {
        if (ConnectionManager._instance) {
            throw new Error('ConnectionManager is a singleton. Use getInstance().');
        }

        this._online = typeof navigator !== 'undefined' ? navigator.onLine : true;
        this._listeners = [];
        this._retryCount = 0;
        this._maxRetries = 5;
        this._retryInterval = 2000; // ms
        this._reconnectTimer = null;

        this._setupListeners();
    }

    isOnline() {
        return this._online;
    }

    getRetryCount() {
        return this._retryCount;
    }

    /**
     * Add a listener for connection change events.
     * @param {Function} callback — (status: { online: boolean }) => void
     */
    onStatusChange(callback) {
        this._listeners.push(callback);
    }

    /**
     * Trigger a check to verify database connectivity.
     */
    async ping() {
        if (!this._online) {
            throw new ConnectionError('ConnectionManager is offline. Aborting request.');
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), AppConfig.performance.apiTimeout);

        try {
            const res = await fetch(`${AppConfig.supabase.url}/rest/v1/`, {
                method: 'GET',
                headers: { 'apikey': AppConfig.supabase.anonKey },
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            return res.ok;
        } catch (err) {
            clearTimeout(timeoutId);
            throw new ConnectionError('Failed to establish contact with database endpoint.', err);
        }
    }

    _setupListeners() {
        if (typeof window === 'undefined') return;

        window.addEventListener('online', () => this._handleStateChange(true));
        window.addEventListener('offline', () => this._handleStateChange(false));
    }

    _handleStateChange(onlineStatus) {
        this._online = onlineStatus;
        
        if (onlineStatus) {
            console.log('[ConnectionManager] Network connection restored. Executing reconnect strategy.');
            this._executeReconnect();
        } else {
            console.warn('[ConnectionManager] Network connection lost. Application running in offline mode.');
            this._clearReconnect();
            this._notifyListeners();
        }
    }

    async _executeReconnect() {
        this._clearReconnect();
        this._retryCount = 0;

        const attemptPing = async () => {
            try {
                const healthy = await this.ping();
                if (healthy) {
                    console.log('[ConnectionManager] Reconnection successful.');
                    this._retryCount = 0;
                    this._notifyListeners();
                    return;
                }
            } catch (_) {
                // fall through
            }

            this._retryCount++;
            if (this._retryCount <= this._maxRetries) {
                const backoff = this._retryInterval * Math.pow(2, this._retryCount - 1);
                console.log(`[ConnectionManager] Reconnect failed. Retrying in ${backoff}ms (Attempt ${this._retryCount}/${this._maxRetries}).`);
                this._reconnectTimer = setTimeout(attemptPing, backoff);
            } else {
                console.error('[ConnectionManager] Maximum reconnection retries exceeded. Database remains offline.');
                this._notifyListeners();
            }
        };

        attemptPing();
    }

    _clearReconnect() {
        if (this._reconnectTimer) {
            clearTimeout(this._reconnectTimer);
            this._reconnectTimer = null;
        }
    }

    _notifyListeners() {
        this._listeners.forEach(cb => {
            try {
                cb({ online: this._online, retries: this._retryCount });
            } catch (_) {}
        });
    }

    destroy() {
        this._clearReconnect();
        if (typeof window !== 'undefined') {
            window.removeEventListener('online', () => this._handleStateChange(true));
            window.removeEventListener('offline', () => this._handleStateChange(false));
        }
        this._listeners = [];
    }
}

export { ConnectionManager };
export default ConnectionManager;
