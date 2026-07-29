/**
 * MIRA JEWELLERS — CONSTANTS LAYER
 * Sprint 6.6+ — Application Non-Magic Parameters
 */

const CONSTANTS = {
    ROUTES: Object.freeze({
        ADMIN_BASE: '/admin',
        DASHBOARD: '/admin',
        PRODUCTS: '/admin/products',
        COLLECTIONS: '/admin/collections',
        MEDIA: '/admin/media',
        ORDERS: '/admin/orders',
        APPOINTMENTS: '/admin/appointments',
        CUSTOMERS: '/admin/customers',
        ANALYTICS: '/admin/analytics',
        SETTINGS: '/admin/settings'
    }),

    STORAGE_KEYS: Object.freeze({
        SESSION: 'mira_admin_session',
        TOKEN: 'mira_admin_token',
        THEME: 'mira_admin_theme',
        COLLAPSED: 'mira_admin_sidebar_collapsed'
    }),

    EVENTS: Object.freeze({
        AUTH: Object.freeze({
            LOGIN_SUCCESS: 'auth:login-success',
            LOGIN_FAILED: 'auth:login-failed',
            LOGOUT: 'auth:logout',
            SESSION_EXPIRED: 'auth:session-expired'
        }),
        SESSION: Object.freeze({
            UNAUTHORIZED: 'session:unauthorized',
            ACTIVITY_DETECTED: 'session:activity-detected'
        }),
        RBAC: Object.freeze({
            ACCESS_DENIED: 'rbac:access-denied',
            ROLE_CHANGED: 'rbac:role-changed'
        })
    }),

    LIMITS: Object.freeze({
        PAGINATION_DEFAULT: 10,
        PAGINATION_MAX: 100,
        MAX_IMAGE_SIZE_BYTES: 15 * 1024 * 1024,  // 15 MB
        MAX_VIDEO_SIZE_BYTES: 100 * 1024 * 1024, // 100 MB
        MAX_ALERTS_COUNT: 20
    }),

    LOCALIZATION: Object.freeze({
        DEFAULT_CURRENCY: 'GBP',
        DEFAULT_LANGUAGE: 'en',
        SUPPORTED_CURRENCIES: Object.freeze(['GBP', 'USD', 'EUR']),
        SUPPORTED_LANGUAGES: Object.freeze(['en', 'fr', 'es'])
    }),

    FILE_TYPES: Object.freeze({
        ACCEPTED_IMAGE_MIMES: Object.freeze(['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
        ACCEPTED_VIDEO_MIMES: Object.freeze(['video/mp4', 'video/quicktime']),
        IMAGE_EXTENSIONS: Object.freeze(['jpg', 'jpeg', 'png', 'webp', 'gif']),
        VIDEO_EXTENSIONS: Object.freeze(['mp4', 'mov'])
    })
};

// Deeply freeze constants object
const AppConstants = Object.freeze(CONSTANTS);

export { AppConstants };
export default AppConstants;
