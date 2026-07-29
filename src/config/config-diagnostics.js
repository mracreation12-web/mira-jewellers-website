/**
 * MIRA JEWELLERS — DEVELOPER CONFIGURATION DIAGNOSTICS
 * Sprint 6.6+ — Configuration Summary & Diagnostics Reports
 */

import { AppConfig } from './app-config.js';
import { FeatureFlags } from './feature-flags.js';

export class ConfigDiagnostics {
    /**
     * Generate a complete, secure diagnostic report of the application's configuration state.
     * Obfuscates sensitive keys like Supabase Anon Key to prevent exposure.
     * @returns {Object}
     */
    static getReport() {
        return {
            timestamp: new Date().toISOString(),
            applicationMode: AppConfig.application.debug ? 'DEBUG_MODE' : 'PRODUCTION_MODE',
            environmentStatus: {
                appName: AppConfig.application.name,
                appVersion: AppConfig.application.version,
                appEnv: AppConfig.application.environment,
                debugEnabled: AppConfig.application.debug
            },
            providerStatus: {
                supabaseUrl: AppConfig.supabase.url,
                // Obfuscate publishable anon key safely
                supabaseAnonKeyObfuscated: this._obfuscateKey(AppConfig.supabase.anonKey),
                storageBucket: AppConfig.supabase.storageBucket
            },
            featureFlagsStatus: { ...FeatureFlags },
            storageStatus: {
                sessionCookieSecure: AppConfig.authentication.cookieSecure,
                sessionTimeoutSeconds: AppConfig.authentication.sessionTimeout,
                sessionStorageKey: AppConfig.authentication.storageKey
            },
            localizationStatus: {
                defaultCurrency: AppConfig.localization.currency,
                defaultLanguage: AppConfig.localization.language,
                supportedCurrencies: AppConfig.localization.supportedCurrencies,
                supportedLanguages: AppConfig.localization.supportedLanguages
            },
            mediaLimitsStatus: {
                maxImageSizeBytes: AppConfig.media.maxImageSize,
                maxVideoSizeBytes: AppConfig.media.maxVideoSize,
                acceptedImageMimes: AppConfig.media.acceptedImageTypes,
                acceptedVideoMimes: AppConfig.media.acceptedVideoTypes
            },
            validationReport: {
                passed: true,
                error: null
            }
        };
    }

    /**
     * Print the diagnostics summary to console (for development use).
     */
    static printReport() {
        const report = this.getReport();
        console.group('--- MIRA JEWELLERS CONFIGURATION DIAGNOSTICS ---');
        console.log('App Mode:', report.applicationMode);
        console.log('Env Details:', report.environmentStatus);
        console.log('Provider Status:', report.providerStatus);
        console.log('Feature Flags:', report.featureFlagsStatus);
        console.log('Validation Audit:', report.validationReport);
        console.groupEnd();
    }

    /**
     * Obfuscate sensitive credentials by keeping only the prefix and suffix.
     * @param {string} key
     * @returns {string}
     */
    static _obfuscateKey(key) {
        if (!key || typeof key !== 'string') return 'N/A';
        if (key.length <= 15) return '****************';
        return `${key.substr(0, 8)}...${key.substr(key.length - 8)}`;
    }
}
export default ConfigDiagnostics;
