/**
 * MIRA JEWELLERS — DATABASE PROVIDER LAYER
 * Sprint 6.7.4 — Provider Abstraction Interface
 */

import { SupabaseClient } from './supabase-client.js';
import { ConnectionManager } from './connection-manager.js';
import { AppConfig } from '../../../config/index.js';

class DatabaseProvider {
    static _instance = null;

    static getInstance() {
        if (!DatabaseProvider._instance) {
            DatabaseProvider._instance = new DatabaseProvider();
        }
        return DatabaseProvider._instance;
    }

    constructor() {
        if (DatabaseProvider._instance) {
            throw new Error('DatabaseProvider is a singleton. Use getInstance().');
        }

        this.providerName = 'supabase';
        this.environment = AppConfig.application.environment;
        
        // Expose underlying client singleton
        this.client = SupabaseClient.getInstance();
        
        // Expose network lifecycle manager
        this.connection = ConnectionManager.getInstance();
    }

    /**
     * Expose current status indicators.
     * @returns {string} — 'online' | 'offline'
     */
    getConnectionStatus() {
        return this.connection.isOnline() ? 'online' : 'offline';
    }

    /**
     * Swap providers dynamically if needed (Firebase / Custom).
     * Repositories call methods on this Provider to resolve DB operations.
     */
    getRawClient() {
        return this.client;
    }
}

export { DatabaseProvider };
export default DatabaseProvider;
