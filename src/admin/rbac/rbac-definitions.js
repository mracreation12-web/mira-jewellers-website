/**
 * MIRA JEWELLERS — RBAC DEFINITIONS
 * Sprint 6.4 — Role & Permission Registry
 *
 * Single source of truth for all roles, permissions, and the role→permission matrix.
 * Configuration-driven — no hardcoded checks anywhere else in the codebase.
 *
 * All data is frozen and immutable at runtime.
 * New roles and permissions are added HERE, never scattered across modules.
 *
 * Future: Supabase JWT claims, database-driven permissions, multi-tenant roles.
 */


// ═══════════════════════════════════════════════════════════════
//  PERMISSIONS
// ═══════════════════════════════════════════════════════════════

/**
 * Frozen enum of every discrete permission in the system.
 * Naming convention: module.action
 */
const PERMISSIONS = Object.freeze({
    // Dashboard
    DASHBOARD_VIEW:       'dashboard.view',

    // Products
    PRODUCTS_VIEW:        'products.view',
    PRODUCTS_CREATE:      'products.create',
    PRODUCTS_EDIT:        'products.edit',
    PRODUCTS_DELETE:      'products.delete',

    // Collections
    COLLECTIONS_VIEW:     'collections.view',
    COLLECTIONS_EDIT:     'collections.edit',

    // Media
    MEDIA_VIEW:           'media.view',
    MEDIA_UPLOAD:         'media.upload',
    MEDIA_DELETE:         'media.delete',

    // Orders
    ORDERS_VIEW:          'orders.view',
    ORDERS_UPDATE:        'orders.update',

    // Appointments
    APPOINTMENTS_VIEW:    'appointments.view',
    APPOINTMENTS_MANAGE:  'appointments.manage',

    // Customers
    CUSTOMERS_VIEW:       'customers.view',
    CUSTOMERS_EDIT:       'customers.edit',

    // Analytics
    ANALYTICS_VIEW:       'analytics.view',

    // Settings
    SETTINGS_VIEW:        'settings.view',
    SETTINGS_EDIT:        'settings.edit',

    // System Administration
    SYSTEM_MANAGE:        'system.manage',
    ROLES_MANAGE:         'roles.manage',
    USERS_MANAGE:         'users.manage'
});


// ═══════════════════════════════════════════════════════════════
//  ROLES
// ═══════════════════════════════════════════════════════════════

/**
 * Frozen enum of every role in the system.
 * Role identifiers are uppercase constants — never use raw strings.
 */
const ROLES = Object.freeze({
    SUPER_ADMIN:       'SUPER_ADMIN',
    ADMIN:             'ADMIN',
    MANAGER:           'MANAGER',
    MEDIA_MANAGER:     'MEDIA_MANAGER',
    PRODUCT_MANAGER:   'PRODUCT_MANAGER',
    ORDER_MANAGER:     'ORDER_MANAGER',
    SALES_MANAGER:     'SALES_MANAGER',
    ANALYTICS_VIEWER:  'ANALYTICS_VIEWER',
    CUSTOMER_SUPPORT:  'CUSTOMER_SUPPORT'
});


// ═══════════════════════════════════════════════════════════════
//  ROLE METADATA
// ═══════════════════════════════════════════════════════════════

/**
 * Human-readable metadata for each role.
 * Used for display, audit logs, and future role management UI.
 */
const ROLE_META = Object.freeze({
    [ROLES.SUPER_ADMIN]: {
        label: 'Super Administrator',
        description: 'Full system access. Can manage roles, users, and all settings.',
        level: 100
    },
    [ROLES.ADMIN]: {
        label: 'Administrator',
        description: 'Full operational access. Cannot manage roles or system config.',
        level: 90
    },
    [ROLES.MANAGER]: {
        label: 'Manager',
        description: 'Manages products, collections, orders, and customers.',
        level: 70
    },
    [ROLES.MEDIA_MANAGER]: {
        label: 'Media Manager',
        description: 'Manages media library, uploads, and asset organization.',
        level: 50
    },
    [ROLES.PRODUCT_MANAGER]: {
        label: 'Product Manager',
        description: 'Manages product catalog, pricing, and collections.',
        level: 50
    },
    [ROLES.ORDER_MANAGER]: {
        label: 'Order Manager',
        description: 'Manages orders, returns, and appointment scheduling.',
        level: 50
    },
    [ROLES.SALES_MANAGER]: {
        label: 'Sales Manager',
        description: 'Views analytics, manages orders and customers.',
        level: 50
    },
    [ROLES.ANALYTICS_VIEWER]: {
        label: 'Analytics Viewer',
        description: 'Read-only access to analytics and dashboard.',
        level: 20
    },
    [ROLES.CUSTOMER_SUPPORT]: {
        label: 'Customer Support',
        description: 'Views customers, orders, and appointments.',
        level: 30
    }
});


// ═══════════════════════════════════════════════════════════════
//  ROLE → PERMISSION MATRIX
// ═══════════════════════════════════════════════════════════════

/**
 * The master mapping from role → Set of granted permissions.
 * Each role explicitly lists its permissions — no implicit inheritance.
 *
 * To add a new role: add a ROLES entry, ROLE_META entry, and a matrix row.
 * To add a new permission: add a PERMISSIONS entry and grant it to roles.
 */
const _ROLE_PERMISSION_MATRIX = {

    [ROLES.SUPER_ADMIN]: Object.values(PERMISSIONS),

    [ROLES.ADMIN]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.PRODUCTS_VIEW,   PERMISSIONS.PRODUCTS_CREATE,
        PERMISSIONS.PRODUCTS_EDIT,   PERMISSIONS.PRODUCTS_DELETE,
        PERMISSIONS.COLLECTIONS_VIEW, PERMISSIONS.COLLECTIONS_EDIT,
        PERMISSIONS.MEDIA_VIEW,      PERMISSIONS.MEDIA_UPLOAD,      PERMISSIONS.MEDIA_DELETE,
        PERMISSIONS.ORDERS_VIEW,     PERMISSIONS.ORDERS_UPDATE,
        PERMISSIONS.APPOINTMENTS_VIEW, PERMISSIONS.APPOINTMENTS_MANAGE,
        PERMISSIONS.CUSTOMERS_VIEW,  PERMISSIONS.CUSTOMERS_EDIT,
        PERMISSIONS.ANALYTICS_VIEW,
        PERMISSIONS.SETTINGS_VIEW,   PERMISSIONS.SETTINGS_EDIT,
        PERMISSIONS.USERS_MANAGE
    ],

    [ROLES.MANAGER]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.PRODUCTS_VIEW,   PERMISSIONS.PRODUCTS_CREATE,
        PERMISSIONS.PRODUCTS_EDIT,
        PERMISSIONS.COLLECTIONS_VIEW, PERMISSIONS.COLLECTIONS_EDIT,
        PERMISSIONS.MEDIA_VIEW,      PERMISSIONS.MEDIA_UPLOAD,
        PERMISSIONS.ORDERS_VIEW,     PERMISSIONS.ORDERS_UPDATE,
        PERMISSIONS.APPOINTMENTS_VIEW, PERMISSIONS.APPOINTMENTS_MANAGE,
        PERMISSIONS.CUSTOMERS_VIEW,  PERMISSIONS.CUSTOMERS_EDIT,
        PERMISSIONS.ANALYTICS_VIEW,
        PERMISSIONS.SETTINGS_VIEW
    ],

    [ROLES.MEDIA_MANAGER]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.MEDIA_VIEW,      PERMISSIONS.MEDIA_UPLOAD,      PERMISSIONS.MEDIA_DELETE,
        PERMISSIONS.PRODUCTS_VIEW,
        PERMISSIONS.COLLECTIONS_VIEW
    ],

    [ROLES.PRODUCT_MANAGER]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.PRODUCTS_VIEW,   PERMISSIONS.PRODUCTS_CREATE,
        PERMISSIONS.PRODUCTS_EDIT,   PERMISSIONS.PRODUCTS_DELETE,
        PERMISSIONS.COLLECTIONS_VIEW, PERMISSIONS.COLLECTIONS_EDIT,
        PERMISSIONS.MEDIA_VIEW,      PERMISSIONS.MEDIA_UPLOAD
    ],

    [ROLES.ORDER_MANAGER]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.ORDERS_VIEW,     PERMISSIONS.ORDERS_UPDATE,
        PERMISSIONS.APPOINTMENTS_VIEW, PERMISSIONS.APPOINTMENTS_MANAGE,
        PERMISSIONS.CUSTOMERS_VIEW,
        PERMISSIONS.PRODUCTS_VIEW
    ],

    [ROLES.SALES_MANAGER]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.ORDERS_VIEW,     PERMISSIONS.ORDERS_UPDATE,
        PERMISSIONS.CUSTOMERS_VIEW,  PERMISSIONS.CUSTOMERS_EDIT,
        PERMISSIONS.ANALYTICS_VIEW,
        PERMISSIONS.PRODUCTS_VIEW,
        PERMISSIONS.APPOINTMENTS_VIEW
    ],

    [ROLES.ANALYTICS_VIEWER]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.ANALYTICS_VIEW
    ],

    [ROLES.CUSTOMER_SUPPORT]: [
        PERMISSIONS.DASHBOARD_VIEW,
        PERMISSIONS.CUSTOMERS_VIEW,
        PERMISSIONS.ORDERS_VIEW,
        PERMISSIONS.APPOINTMENTS_VIEW, PERMISSIONS.APPOINTMENTS_MANAGE,
        PERMISSIONS.PRODUCTS_VIEW
    ]
};

/** Frozen, Set-based matrix for O(1) lookups */
const ROLE_PERMISSION_MATRIX = Object.freeze(
    Object.fromEntries(
        Object.entries(_ROLE_PERMISSION_MATRIX).map(
            ([role, perms]) => [role, Object.freeze(new Set(perms))]
        )
    )
);


// ═══════════════════════════════════════════════════════════════
//  ROUTE → PERMISSION MAPPING
// ═══════════════════════════════════════════════════════════════

/**
 * Maps admin page names to the permission required to access them.
 * Used by the route guard and navigation authorization layers.
 */
const ROUTE_PERMISSIONS = Object.freeze({
    dashboard:    PERMISSIONS.DASHBOARD_VIEW,
    products:     PERMISSIONS.PRODUCTS_VIEW,
    collections:  PERMISSIONS.COLLECTIONS_VIEW,
    media:        PERMISSIONS.MEDIA_VIEW,
    orders:       PERMISSIONS.ORDERS_VIEW,
    appointments: PERMISSIONS.APPOINTMENTS_VIEW,
    customers:    PERMISSIONS.CUSTOMERS_VIEW,
    analytics:    PERMISSIONS.ANALYTICS_VIEW,
    settings:     PERMISSIONS.SETTINGS_VIEW
});


export {
    PERMISSIONS,
    ROLES,
    ROLE_META,
    ROLE_PERMISSION_MATRIX,
    ROUTE_PERMISSIONS
};
