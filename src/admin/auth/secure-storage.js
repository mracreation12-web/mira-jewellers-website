/**
 * MIRA JEWELLERS — SECURE STORAGE ABSTRACTION
 * Phase 6.2 — Token & Session Storage
 *
 * Provides a unified, secure storage interface.
 * Abstracts localStorage/sessionStorage with:
 *   - Key namespacing
 *   - JSON serialization
 *   - Expiration support
 *   - Graceful fallback when storage unavailable
 *
 * Future: Can swap to encrypted IndexedDB or server-side sessions.
 */

const STORAGE_PREFIX = 'mira_admin_';

class SecureStorage {
    constructor(storageBackend = null) {
        this._storage = storageBackend || this._detectStorage();
        this._memoryFallback = new Map();
        this._available = this._testAvailability();
        this.purgeExpired();
    }

    /** Detect best available storage backend */
    _detectStorage() {
        try {
            const test = '__mira_test__';
            window.localStorage.setItem(test, '1');
            window.localStorage.removeItem(test);
            return window.localStorage;
        } catch (_) {
            return null;
        }
    }

    /** Test if storage is actually usable */
    _testAvailability() {
        if (!this._storage) return false;
        try {
            const key = STORAGE_PREFIX + '__test__';
            this._storage.setItem(key, '1');
            this._storage.removeItem(key);
            return true;
        } catch (_) {
            return false;
        }
    }

    /**
     * Scan storage and remove any expired envelopes to prevent storage footprint leaks.
     */
    purgeExpired() {
        if (this._available) {
            try {
                const keysToValidate = [];
                for (let i = 0; i < this._storage.length; i++) {
                    const k = this._storage.key(i);
                    if (k && k.startsWith(STORAGE_PREFIX)) {
                        keysToValidate.push(k);
                    }
                }
                
                keysToValidate.forEach(nsKey => {
                    try {
                        const raw = this._storage.getItem(nsKey);
                        if (raw) {
                            const envelope = JSON.parse(raw);
                            if (envelope && envelope.exp && Date.now() > envelope.exp) {
                                this._storage.removeItem(nsKey);
                            }
                        }
                    } catch (_) {
                        this._storage.removeItem(nsKey);
                    }
                });
            } catch (_) { /* scan failed */ }
        }

        // Clean memory fallback
        for (const [nsKey, raw] of this._memoryFallback.entries()) {
            try {
                const envelope = JSON.parse(raw);
                if (envelope && envelope.exp && Date.now() > envelope.exp) {
                    this._memoryFallback.delete(nsKey);
                }
            } catch (_) {
                this._memoryFallback.delete(nsKey);
            }
        }
    }

    /** Get full namespaced key */
    _key(key) {
        return STORAGE_PREFIX + key;
    }

    /**
     * Store a value with optional TTL (in milliseconds).
     * @param {string} key
     * @param {*} value — Will be JSON-serialized
     * @param {number|null} ttlMs — Time to live in ms, null for no expiry
     */
    set(key, value, ttlMs = null) {
        const envelope = {
            v: value,
            ts: Date.now(),
            exp: ttlMs ? Date.now() + ttlMs : null
        };

        const serialized = JSON.stringify(envelope);
        const nsKey = this._key(key);

        if (this._available) {
            try {
                this._storage.setItem(nsKey, serialized);
                return true;
            } catch (err) {
                // Storage full or blocked — fall through to memory
                console.warn('[SecureStorage] Storage write failed:', err.message);
            }
        }

        this._memoryFallback.set(nsKey, serialized);
        return true;
    }

    /**
     * Retrieve a value. Returns null if missing or expired.
     * @param {string} key
     * @returns {*|null}
     */
    get(key) {
        const nsKey = this._key(key);
        let raw = null;

        if (this._available) {
            try {
                raw = this._storage.getItem(nsKey);
            } catch (_) { /* read failed */ }
        }

        if (!raw) {
            raw = this._memoryFallback.get(nsKey) || null;
        }

        if (!raw) return null;

        try {
            const envelope = JSON.parse(raw);

            // Check expiration
            if (envelope.exp && Date.now() > envelope.exp) {
                this.remove(key);
                return null;
            }

            return envelope.v;
        } catch (_) {
            // Corrupted data — remove it
            this.remove(key);
            return null;
        }
    }

    /**
     * Remove a key.
     */
    remove(key) {
        const nsKey = this._key(key);

        if (this._available) {
            try {
                this._storage.removeItem(nsKey);
            } catch (_) { /* removal failed */ }
        }

        this._memoryFallback.delete(nsKey);
    }

    /**
     * Check if a key exists and is not expired.
     */
    has(key) {
        return this.get(key) !== null;
    }

    /**
     * Clear all Mira admin storage keys.
     */
    clearAll() {
        if (this._available) {
            try {
                const keysToRemove = [];
                for (let i = 0; i < this._storage.length; i++) {
                    const k = this._storage.key(i);
                    if (k && k.startsWith(STORAGE_PREFIX)) {
                        keysToRemove.push(k);
                    }
                }
                keysToRemove.forEach(k => this._storage.removeItem(k));
            } catch (_) { /* clear failed */ }
        }

        // Clear memory fallback
        for (const k of this._memoryFallback.keys()) {
            if (k.startsWith(STORAGE_PREFIX)) {
                this._memoryFallback.delete(k);
            }
        }
    }

    /** Whether persistent storage is available */
    get isAvailable() {
        return this._available;
    }
}

/** Singleton instances for localStorage and sessionStorage */
let _persistentInstance = null;
let _sessionInstance = null;

function getPersistentStorage() {
    if (!_persistentInstance) {
        _persistentInstance = new SecureStorage(window.localStorage);
    }
    return _persistentInstance;
}

function getSessionStorage() {
    if (!_sessionInstance) {
        _sessionInstance = new SecureStorage(window.sessionStorage);
    }
    return _sessionInstance;
}

export { SecureStorage, getPersistentStorage, getSessionStorage, STORAGE_PREFIX };
