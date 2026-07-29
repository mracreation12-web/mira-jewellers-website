/**
 * MIRA JEWELLERS — DATABASE LAYERS BARREL INDEX
 * Sprint 6.7.4 — Root Exports
 */

export { SupabaseClient } from './client/supabase-client.js';
export { ConnectionManager } from './client/connection-manager.js';
export { DatabaseProvider } from './client/provider.js';
export { BaseRepository } from './repositories/base-repository.js';
export { StorageProvider } from './services/storage-provider.js';
export { RealtimeProvider } from './services/realtime-provider.js';
export { HealthCheck } from './health/health-check.js';
export { SupabaseDiagnostics } from './health/supabase-diagnostics.js';
export * from './utils/supabase-errors.js';
