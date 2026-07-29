/**
 * MIRA JEWELLERS — CONFIGURATION REGISTRY
 * Sprint 6.6+ — Single Source of Truth
 */

import { EnvironmentLoader } from './environment-loader.js';

// Load and normalize environmental parameters
const env = EnvironmentLoader.load();

// Group configurations into logical domains
const config = {
    application: Object.freeze({
        name: env.appName,
        version: env.appVersion,
        environment: env.appEnv,
        debug: env.enableDebug
    }),
    supabase: Object.freeze({
        url: env.supabaseUrl,
        anonKey: env.supabaseAnonKey,
        storageBucket: env.mediaBucket
    }),
    authentication: Object.freeze({
        sessionTimeout: env.adminSessionTimeout,
        cookieSecure: env.appEnv !== 'development',
        storageKey: 'mira_admin_session'
    }),
    media: Object.freeze({
        defaultBucket: env.mediaBucket,
        maxImageSize: 15 * 1024 * 1024,  // 15 MB
        maxVideoSize: 100 * 1024 * 1024, // 100 MB
        acceptedImageTypes: Object.freeze(['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
        acceptedVideoTypes: Object.freeze(['video/mp4', 'video/quicktime'])
    }),
    performance: Object.freeze({
        apiTimeout: env.apiTimeout,
        lazyLoadingDelay: 200,
        cacheMaxAge: 300 // 5 minutes
    }),
    localization: Object.freeze({
        currency: env.defaultCurrency,
        language: env.defaultLanguage,
        supportedCurrencies: Object.freeze(['GBP', 'USD', 'EUR']),
        supportedLanguages: Object.freeze(['en', 'fr', 'es'])
    }),
    security: Object.freeze({
        restrictIframe: true,
        csrfHeader: 'X-CSRF-Token',
        xssProtection: '1; mode=block'
    })
};

// Deeply freeze the configuration registry
const AppConfig = Object.freeze(config);

export { AppConfig };
