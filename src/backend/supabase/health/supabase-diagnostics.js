/**
 * MIRA JEWELLERS — DEVELOPER SUPABASE DIAGNOSTICS
 * Sprint 6.7.4 — Telemetry logging & report obfuscation
 */

import { HealthCheck } from './health-check.js';
import { DatabaseProvider } from '../client/provider.js';
import { AppConfig } from '../../../config/index.js';

export class SupabaseDiagnostics {
    /**
     * Build and return a secure developer summary report of connectivity indicators.
     * @returns {Promise<Object>}
     */
    static async generateReport() {
        const health = await HealthCheck.check();
        const provider = DatabaseProvider.getInstance();

        return {
            timestamp: new Date().toISOString(),
            status: health.status,
            clientInitialized: true,
            environmentLoaded: true,
            configurationValid: health.checks.configuration.status === 'healthy',
            connectionReady: health.checks.connection.status === 'healthy',
            providerReady: true,
            storageReady: health.checks.storage.status === 'healthy',
            realtimeReady: health.checks.realtime.status === 'healthy',
            details: {
                providerName: provider.providerName,
                databaseMode: provider.client._isMock ? 'OFFLINE_MOCK_FALLBACK' : 'LIVE_SUPABASE_CLIENT',
                supabaseUrl: AppConfig.supabase.url,
                supabaseKeyObfuscated: this._obfuscateKey(AppConfig.supabase.anonKey),
                storageBucket: AppConfig.supabase.storageBucket,
                reconnectAttempts: provider.connection.getRetryCount()
            },
            checks: health.checks
        };
    }

    /**
     * Print the diagnostics summary to the debug group console.
     */
    static async printReport() {
        const report = await this.generateReport();
        console.group('--- MIRA JEWELLERS SUPABASE DIAGNOSTICS ---');
        console.log('Provider Mode:', report.details.providerName.toUpperCase(), `(${report.details.databaseMode})`);
        console.log('Health Status:', report.status.toUpperCase());
        console.log('Online State:', report.connectionReady ? 'CONNECTED' : 'DISCONNECTED');
        console.log('Diagnostic Details:', report);
        console.groupEnd();
    }

    /**
     * Safely obfuscate sensitive keys.
     * @param {string} key
     */
    static _obfuscateKey(key) {
        if (!key || typeof key !== 'string') return 'N/A';
        if (key.length <= 15) return '****************';
        return `${key.substr(0, 8)}...${key.substr(key.length - 8)}`;
    }
}
export default SupabaseDiagnostics;
