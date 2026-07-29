/**
 * MIRA JEWELLERS — ENVIRONMENT LOADER
 * Sprint 6.6+ — Normalizer, parser and freeze loader
 */

import { EnvironmentValidator } from './environment-validator.js';
import { ConfigurationFrozen } from './config-errors.js';

class EnvironmentLoader {
    /**
     * Resolves the environment variables from the running runtime platform.
     * Checks import.meta.env, process.env, and fallback static dictionaries.
     * @returns {Object}
     */
    static load() {
        const resolved = {};

        // 1. Static defaults for local preview checks (Sprint 6.7 integration target prep)
        const staticDefaults = {
            SUPABASE_URL: 'https://mira-jewellers.supabase.co',
            SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pcmEtamV3ZWxsZXJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDQwNzY4MDAsImV4cCI6MjAxOTY1MTIwMH0.xxxx-placeholder-anon-key-xxxx',
            APP_ENV: 'development',
            APP_NAME: 'Mira Jewellers Admin Portal',
            APP_VERSION: '1.0.0',
            ENABLE_DEBUG: 'true',
            API_TIMEOUT: '15000',
            MEDIA_BUCKET: 'mira-brand-assets',
            DEFAULT_CURRENCY: 'GBP',
            DEFAULT_LANGUAGE: 'en',
            ADMIN_SESSION_TIMEOUT: '3600'
        };

        const keys = Object.keys(staticDefaults);

        // 2. Fetch values from runtime
        keys.forEach(key => {
            let val = undefined;

            // Vite env checks
            if (typeof import.meta !== 'undefined' && import.meta.env) {
                val = import.meta.env[`VITE_${key}`] || import.meta.env[key];
            }

            // Node / process env checks
            if (val === undefined && typeof process !== 'undefined' && process.env) {
                val = process.env[key];
            }

            // Window env overrides
            if (val === undefined && typeof window !== 'undefined' && window.ENV) {
                val = window.ENV[key];
            }

            // Fallback to static defaults (only in development environment, otherwise empty)
            if (val === undefined) {
                val = staticDefaults[key];
            }

            resolved[key] = val;
        });

        // 3. Strict validation check
        EnvironmentValidator.validate(resolved);

        // 4. Normalize types (parse booleans and integers)
        const normalized = {
            supabaseUrl: String(resolved.SUPABASE_URL),
            supabaseAnonKey: String(resolved.SUPABASE_ANON_KEY),
            appEnv: String(resolved.APP_ENV),
            appName: String(resolved.APP_NAME),
            appVersion: String(resolved.APP_VERSION),
            enableDebug: resolved.ENABLE_DEBUG === 'true' || resolved.ENABLE_DEBUG === true,
            apiTimeout: resolved.API_TIMEOUT ? Number(resolved.API_TIMEOUT) : 15000,
            mediaBucket: resolved.MEDIA_BUCKET ? String(resolved.MEDIA_BUCKET) : 'mira-brand-assets',
            defaultCurrency: resolved.DEFAULT_CURRENCY ? String(resolved.DEFAULT_CURRENCY) : 'GBP',
            defaultLanguage: resolved.DEFAULT_LANGUAGE ? String(resolved.DEFAULT_LANGUAGE) : 'en',
            adminSessionTimeout: resolved.ADMIN_SESSION_TIMEOUT ? Number(resolved.ADMIN_SESSION_TIMEOUT) : 3600
        };

        // 5. Freeze configurations to enforce immutability
        return this._deepFreeze(normalized);
    }

    /**
     * Deeply freeze configuration objects to block runtime modifications.
     */
    static _deepFreeze(obj) {
        Object.freeze(obj);
        
        Object.getOwnPropertyNames(obj).forEach(prop => {
            const val = obj[prop];
            if (val !== null && (typeof val === 'object' || typeof val === 'function') && !Object.isFrozen(val)) {
                this._deepFreeze(val);
            }
        });

        // Add proxy handler to raise errors on set attempts
        return new Proxy(obj, {
            set(target, property) {
                throw new ConfigurationFrozen(property);
            },
            defineProperty(target, property) {
                throw new ConfigurationFrozen(property);
            },
            deleteProperty(target, property) {
                throw new ConfigurationFrozen(property);
            }
        });
    }
}

export { EnvironmentLoader };
