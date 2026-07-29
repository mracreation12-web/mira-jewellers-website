/**
 * MIRA JEWELLERS — NAVIGATION EVENTS BUS LAYER
 * Centralized, decoupled Event Bus for all Navigation modules.
 */

export class NavigationEvents {
    static instances = new WeakMap();

    static _isDev() {
        return typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
    }

    static _log(...args) {
        if (NavigationEvents._isDev()) console.log('NavigationEvents:', ...args);
    }

    static _warn(...args) {
        if (NavigationEvents._isDev()) console.warn('NavigationEvents:', ...args);
    }

    static _error(...args) {
        if (NavigationEvents._isDev()) console.error('NavigationEvents:', ...args);
    }

    static init(root) {
        if (!root) {
            NavigationEvents._warn('Root element missing.');
            return null;
        }

        if (this.instances.has(root)) {
            return this.instances.get(root);
        }

        const instance = new NavigationEvents(root);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root) {
        this.root = root;
        this.listeners = new Map();
        this.isPaused = false;
        this.boundHandlers = {};
    }

    subscribe(eventName, callback) {
        if (!this.listeners.has(eventName)) {
            this.listeners.set(eventName, new Set());
        }
        this.listeners.get(eventName).add(callback);
    }

    unsubscribe(eventName, callback) {
        if (this.listeners.has(eventName)) {
            this.listeners.get(eventName).delete(callback);
            if (this.listeners.get(eventName).size === 0) {
                this.listeners.delete(eventName);
            }
        }
    }

    once(eventName, callback) {
        const wrapper = (payload) => {
            callback(payload);
            this.unsubscribe(eventName, wrapper);
        };
        this.subscribe(eventName, wrapper);
    }

    emit(eventName, customMetadata = {}) {
        if (this.isPaused) return;

        const payload = this._normalizePayload(eventName, customMetadata);
        NavigationEvents._log(`Emit: ${eventName}`, payload);

        if (this.listeners.has(eventName)) {
            Array.from(this.listeners.get(eventName)).forEach(callback => {
                try {
                    callback(payload);
                } catch (error) {
                    NavigationEvents._error(`Error in listener for ${eventName}`, error);
                }
            });
        }
    }

    clear() {
        this.listeners.clear();
    }

    pause() {
        this.isPaused = true;
    }

    resume() {
        this.isPaused = false;
    }

    _normalizePayload(eventName, customMetadata = {}) {
        return Object.freeze({
            event: eventName,
            timestamp: Date.now(),
            source: 'NavigationEvents',
            target: this.root,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight,
                devicePixelRatio: window.devicePixelRatio
            },
            motionPreference: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'standard',
            metadata: customMetadata
        });
    }

    destroy() {
        this.clear();
        NavigationEvents.instances.delete(this.root);
        NavigationEvents._log('Destroyed successfully.');
    }
}
