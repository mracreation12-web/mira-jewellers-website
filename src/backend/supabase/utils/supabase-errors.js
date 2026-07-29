/**
 * MIRA JEWELLERS — SUPABASE SYSTEM ERRORS
 * Sprint 6.7.4 — Standardized Exceptions
 */

export class SupabaseBaseError extends Error {
    constructor(message, code = null) {
        super(message);
        this.name = 'SupabaseBaseError';
        this.code = code;
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export class ConfigurationError extends SupabaseBaseError {
    constructor(message) {
        super(message || 'Invalid or missing Supabase configurations.', 'ERR_CONFIG');
        this.name = 'ConfigurationError';
    }
}

export class ConnectionError extends SupabaseBaseError {
    constructor(message, details = null) {
        super(message || 'Database connection failure. Please verify network accessibility.', 'ERR_CONNECTION');
        this.name = 'ConnectionError';
        this.details = details;
    }
}

export class AuthenticationError extends SupabaseBaseError {
    constructor(message) {
        super(message || 'Authentication operation failed.', 'ERR_AUTH');
        this.name = 'AuthenticationError';
    }
}

export class StorageError extends SupabaseBaseError {
    constructor(message, bucketName = null) {
        super(message || `Storage bucket error: "${bucketName || 'unknown'}".`, 'ERR_STORAGE');
        this.name = 'StorageError';
        this.bucketName = bucketName;
    }
}

export class TimeoutError extends SupabaseBaseError {
    constructor(message) {
        super(message || 'Supabase request timed out.', 'ERR_TIMEOUT');
        this.name = 'TimeoutError';
    }
}

export class UnknownProviderError extends SupabaseBaseError {
    constructor(provider) {
        super(`Unsupported database / cloud provider: "${provider}".`, 'ERR_UNKNOWN_PROVIDER');
        this.name = 'UnknownProviderError';
    }
}
export default SupabaseBaseError;
