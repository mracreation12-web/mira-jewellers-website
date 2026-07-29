/**
 * MIRA JEWELLERS — AUTH CONFIGURATION
 * Phase 6.3 — Centralized Route & Session Configuration
 *
 * Provides:
 *   - Route classification (public / protected)
 *   - Route metadata (title, icon, requiredRole)
 *   - Session timing configuration
 *   - Storage key registry
 *   - Future RBAC / multi-admin readiness
 */

import { AppConfig, AppConstants } from '../../config/index.js';

export const AUTH_CONFIG = Object.freeze({
    /** Root prefix for the admin app */
    adminPrefix: AppConstants.ROUTES.ADMIN_BASE,

    /** Login page path (public — must not require authentication) */
    loginPath: AppConstants.ROUTES.ADMIN_BASE + '/login',

    /** Default redirect after successful login */
    defaultRedirect: AppConstants.ROUTES.ADMIN_BASE,

    /** List of protected route paths that require authentication */
    protectedRoutes: [
        AppConstants.ROUTES.ADMIN_BASE,
        AppConstants.ROUTES.ADMIN_BASE + '/',
        AppConstants.ROUTES.DASHBOARD,
        AppConstants.ROUTES.PRODUCTS,
        AppConstants.ROUTES.COLLECTIONS,
        AppConstants.ROUTES.MEDIA,
        AppConstants.ROUTES.ORDERS,
        AppConstants.ROUTES.APPOINTMENTS,
        AppConstants.ROUTES.CUSTOMERS,
        AppConstants.ROUTES.ANALYTICS,
        AppConstants.ROUTES.SETTINGS
    ],

    /** Public routes — accessible without authentication */
    publicRoutes: [
        '/',
        '/index.html',
        AppConstants.ROUTES.ADMIN_BASE + '/login'
    ],

    /**
     * Route metadata registry — provides structured info for each admin page.
     * Used by route guard, breadcrumbs, and future RBAC layer.
     */
    routeMeta: Object.freeze({
        dashboard:    { title: 'Dashboard',    protected: true, requiredRole: 'admin' },
        products:     { title: 'Products',     protected: true, requiredRole: 'admin' },
        collections:  { title: 'Collections',  protected: true, requiredRole: 'admin' },
        media:        { title: 'Media Library', protected: true, requiredRole: 'admin' },
        orders:       { title: 'Orders',       protected: true, requiredRole: 'admin' },
        appointments: { title: 'Appointments', protected: true, requiredRole: 'admin' },
        customers:    { title: 'Customers',    protected: true, requiredRole: 'admin' },
        analytics:    { title: 'Analytics',    protected: true, requiredRole: 'admin' },
        settings:     { title: 'Settings',     protected: true, requiredRole: 'admin' }
    }),

    /** Session and storage configuration options */
    storageKeys: {
        token: AppConstants.STORAGE_KEYS.TOKEN,
        refresh: 'auth_refresh',
        remember: 'auth_remember',
        user: AppConstants.STORAGE_KEYS.SESSION
    },

    /** Session timing (milliseconds) */
    session: Object.freeze({
        /** Default session duration from AppConfig */
        defaultTTL: AppConfig.authentication.sessionTimeout * 1000,

        /** Remember-me session duration: 30 days */
        rememberTTL: 30 * 24 * 60 * 60 * 1000,

        /** How far before expiry to attempt token refresh: 5 minutes */
        refreshBuffer: 5 * 60 * 1000,

        /** Tab-return session revalidation cooldown: 30 seconds */
        visibilityCheckCooldown: 30 * 1000
    })
});

