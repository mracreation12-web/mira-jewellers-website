/**
 * MIRA JEWELLERS — SUPABASE CONFIGURATION
 * Sprint 6.6+ — Exposes Supabase properties fetched from AppConfig
 *
 * Prepares configuration options for Supabase JS client integration.
 * Real connection/instantiation is deferred to Sprint 6.7.
 */

import { AppConfig } from './app-config.js';

const SupabaseConfig = Object.freeze({
    url: AppConfig.supabase.url,
    anonKey: AppConfig.supabase.anonKey,
    storage: Object.freeze({
        bucketName: AppConfig.supabase.storageBucket,
        maxFileSize: AppConfig.media.maxImageSize,
        apiTimeout: AppConfig.performance.apiTimeout
    }),
    realtime: Object.freeze({
        enabled: true,
        timeout: AppConfig.performance.apiTimeout,
        heartbeatInterval: 30000,
        presenceEnabled: true
    }),
    edgeFunctions: Object.freeze({
        endpoint: `${AppConfig.supabase.url}/functions/v1`,
        timeout: AppConfig.performance.apiTimeout
    }),
    auth: Object.freeze({
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: AppConfig.authentication.storageKey
    })
});

export { SupabaseConfig };
