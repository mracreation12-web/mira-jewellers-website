/**
 * MIRA JEWELLERS — ENVIRONMENT VALIDATOR LAYER
 * Sprint 6.6+ — Secure validation validation rules
 */

import {
    MissingEnvironmentVariable,
    InvalidURL,
    InvalidTimeout,
    InvalidBoolean,
    UnknownEnvironment
} from './config-errors.js';

export class EnvironmentValidator {
    /**
     * Perform strict type and value checks on environment configurations.
     * @param {Object} env — Map of raw string values
     */
    static validate(env) {
        // 1. Required Key Checks
        const requiredKeys = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'APP_ENV', 'APP_NAME'];
        requiredKeys.forEach(key => {
            if (!env[key] || String(env[key]).trim() === '') {
                throw new MissingEnvironmentVariable(key);
            }
        });

        // 2. URL Format Check
        this._validateUrl('SUPABASE_URL', env.SUPABASE_URL);

        // 3. APP_ENV Values Check
        const validEnvs = ['development', 'staging', 'production', 'test'];
        if (!validEnvs.includes(env.APP_ENV)) {
            throw new UnknownEnvironment(env.APP_ENV);
        }

        // 4. Timeout Value Checks
        if (env.API_TIMEOUT !== undefined) {
            const apiTimeout = Number(env.API_TIMEOUT);
            if (isNaN(apiTimeout) || apiTimeout <= 0 || !Number.isInteger(apiTimeout)) {
                throw new InvalidTimeout('API_TIMEOUT', env.API_TIMEOUT);
            }
        }

        if (env.ADMIN_SESSION_TIMEOUT !== undefined) {
            const sessionTimeout = Number(env.ADMIN_SESSION_TIMEOUT);
            if (isNaN(sessionTimeout) || sessionTimeout <= 0 || !Number.isInteger(sessionTimeout)) {
                throw new InvalidTimeout('ADMIN_SESSION_TIMEOUT', env.ADMIN_SESSION_TIMEOUT);
            }
        }

        // 5. Boolean Values Check
        if (env.ENABLE_DEBUG !== undefined) {
            const val = String(env.ENABLE_DEBUG).trim().toLowerCase();
            if (val !== 'true' && val !== 'false') {
                throw new InvalidBoolean('ENABLE_DEBUG', env.ENABLE_DEBUG);
            }
        }

        // 6. Currency Format Check
        if (env.DEFAULT_CURRENCY && !/^[A-Z]{3}$/.test(env.DEFAULT_CURRENCY)) {
            throw new Error(`DEFAULT_CURRENCY must be a valid 3-letter ISO code. Received: "${env.DEFAULT_CURRENCY}"`);
        }

        // 7. Language Format Check
        if (env.DEFAULT_LANGUAGE && !/^[a-z]{2}(-[A-Z]{2})?$/.test(env.DEFAULT_LANGUAGE)) {
            throw new Error(`DEFAULT_LANGUAGE must be a valid language code (e.g. en, fr, en-US). Received: "${env.DEFAULT_LANGUAGE}"`);
        }

        // 8. Storage Bucket Check
        if (env.MEDIA_BUCKET && !/^[a-z0-9.-]{3,63}$/.test(env.MEDIA_BUCKET)) {
            throw new Error(`MEDIA_BUCKET must be a valid bucket name (3-63 characters, lowercase letters, numbers, hyphens). Received: "${env.MEDIA_BUCKET}"`);
        }

        return true;
    }

    /**
     * Validate URL format using standard URL parser.
     * @param {string} key
     * @param {string} val
     */
    static _validateUrl(key, val) {
        try {
            const url = new URL(val);
            if (url.protocol !== 'http:' && url.protocol !== 'https:') {
                throw new Error();
            }
        } catch (_) {
            throw new InvalidURL(key, val);
        }
    }
}
export default EnvironmentValidator;
