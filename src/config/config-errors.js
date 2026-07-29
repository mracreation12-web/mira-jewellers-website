/**
 * MIRA JEWELLERS — CONFIGURATION CUSTOM ERRORS
 * Sprint 6.6+ — Standardized Architecture Exceptions
 */

export class ConfigurationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConfigurationError';
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export class MissingEnvironmentVariable extends ConfigurationError {
    constructor(variableName) {
        super(`Critical environment variable "${variableName}" is missing or empty. Application boot aborted.`);
        this.name = 'MissingEnvironmentVariable';
    }
}

export class InvalidURL extends ConfigurationError {
    constructor(variableName, value) {
        super(`Environment variable "${variableName}" contains an invalid URL format: "${value}".`);
        this.name = 'InvalidURL';
    }
}

export class InvalidTimeout extends ConfigurationError {
    constructor(variableName, value) {
        super(`Timeout configuration "${variableName}" must be a positive integer. Received: "${value}".`);
        this.name = 'InvalidTimeout';
    }
}

export class InvalidBoolean extends ConfigurationError {
    constructor(variableName, value) {
        super(`Boolean configuration "${variableName}" must be "true", "false", or boolean. Received: "${value}".`);
        this.name = 'InvalidBoolean';
    }
}

export class ConfigurationFrozen extends ConfigurationError {
    constructor(property) {
        super(`Attempted mutation of frozen configuration property "${property}". Writes are strictly prohibited.`);
        this.name = 'ConfigurationFrozen';
    }
}

export class UnknownEnvironment extends ConfigurationError {
    constructor(value) {
        super(`Environment configuration APP_ENV must be "development", "staging", "production", or "test". Received: "${value}".`);
        this.name = 'UnknownEnvironment';
    }
}

export class UnknownProvider extends ConfigurationError {
    constructor(provider) {
        super(`Storage / Realtime provider "${provider}" is unknown or unsupported.`);
        this.name = 'UnknownProvider';
    }
}
