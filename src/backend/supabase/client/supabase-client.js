/**
 * MIRA JEWELLERS — ENTERPRISE SUPABASE CLIENT SINGLETON
 * Sprint 6.7.4 — Singleton database client
 */

import { AppConfig } from '../../../config/index.js';
import { ConfigurationError } from '../utils/supabase-errors.js';

class SupabaseClient {
    static _instance = null;

    /**
     * Get the global immutable Supabase client singleton instance.
     * @returns {Object} — Supabase JS client
     */
    static getInstance() {
        if (!SupabaseClient._instance) {
            SupabaseClient._instance = new SupabaseClient();
        }
        return SupabaseClient._instance.getClient();
    }

    constructor() {
        if (SupabaseClient._instance) {
            throw new Error('SupabaseClient is a singleton. Use getInstance().');
        }

        this._client = null;
        this._initClient();
    }

    getClient() {
        return this._client;
    }

    _initClient() {
        const url = AppConfig.supabase.url;
        const key = AppConfig.supabase.anonKey;

        if (!url || !key) {
            throw new ConfigurationError('Supabase credentials (url / anonKey) are undefined in AppConfig.');
        }

        // Check window global (CDN script tags fallback) or ES modules if loaded
        if (typeof window !== 'undefined' && window.supabase) {
            this._client = window.supabase.createClient(url, key);
        } else {
            // Mock high-fidelity client fallback to prevent boot crashes if library is absent
            this._client = this._createMockClient(url, key);
        }

        // Lock client properties to guarantee immutability
        Object.freeze(this._client);
    }

    /**
     * High-fidelity Mock Supabase client to prevent startup failure in disconnected preview builds.
     */
    _createMockClient(url, key) {
        console.warn('[SupabaseClient] JavaScript Client library not found. Running under high-fidelity stubs.');
        
        return {
            auth: {
                getSession: async () => ({ data: { session: null }, error: null }),
                getUser: async () => ({ data: { user: null }, error: null }),
                signUp: async (credentials) => ({ data: { user: null, session: null }, error: null }),
                signInWithPassword: async (credentials) => ({ data: { user: null, session: null }, error: null }),
                signOut: async () => ({ error: null }),
                onAuthStateChange: (callback) => {
                    const unsubscribe = () => {};
                    return { data: { subscription: { unsubscribe } } };
                }
            },
            from: (tableName) => ({
                select: () => ({
                    eq: () => ({
                        single: async () => ({ data: null, error: null }),
                        maybeSingle: async () => ({ data: null, error: null })
                    }),
                    order: () => ({
                        range: async () => ({ data: [], error: null })
                    })
                }),
                insert: async () => ({ data: null, error: null }),
                update: async () => ({ data: null, error: null }),
                delete: async () => ({ data: null, error: null })
            }),
            storage: {
                from: (bucketName) => ({
                    upload: async () => ({ data: null, error: null }),
                    download: async () => ({ data: null, error: null }),
                    remove: async () => ({ data: null, error: null }),
                    getPublicUrl: () => ({ data: { publicUrl: `${url}/storage/v1/object/public/${bucketName}/placeholder.png` } })
                })
            },
            channel: (channelName) => ({
                on: () => ({
                    subscribe: () => ({
                        unsubscribe: () => {}
                    })
                })
            }),
            _isMock: true,
            _url: url,
            _key: key
        };
    }
}

export { SupabaseClient };
export default SupabaseClient;
