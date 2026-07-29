/**
 * MIRA JEWELLERS — FEATURE FLAGS LAYER
 * Sprint 6.6+ — Immutable Feature Flags Registry
 */

import { AppConfig } from './app-config.js';

const isDev = AppConfig.application.environment === 'development';

const flags = {
    ENABLE_ANALYTICS: true,
    ENABLE_NOTIFICATIONS: true,
    ENABLE_MEDIA: true,
    
    // Realtime / WS features (Development / Staging only for now)
    ENABLE_REALTIME: isDev || AppConfig.application.environment === 'staging',
    
    // Future AI and Chat integrations
    ENABLE_AI: isDev,
    ENABLE_CHAT: isDev,
    
    // Active features
    ENABLE_SEARCH: true,
    ENABLE_APPOINTMENTS: true,
    ENABLE_REVIEWS: true,
    ENABLE_CART: true,
    ENABLE_WISHLIST: true
};

// Deeply freeze feature flags to block runtime changes
const FeatureFlags = Object.freeze(flags);

export { FeatureFlags };
