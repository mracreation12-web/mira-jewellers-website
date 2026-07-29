/**
 * MIRA JEWELLERS — DASHBOARD WIDGET CONFIGURATION MODEL
 * Sprint 6.5 — Centralized Configuration Models
 */

export const WIDGET_CONFIGS = Object.freeze({
    welcome: {
        id: 'welcome',
        containerSelector: '#dashboard-welcome-mount',
        requiredPermission: 'dashboard.view',
        role: 'banner',
        ariaLabel: 'Welcome Banner'
    },
    statistics: {
        id: 'statistics',
        containerSelector: '#dashboard-stats-mount',
        requiredPermission: 'dashboard.view',
        role: 'region',
        ariaLabel: 'Store Metrics'
    },
    revenue: {
        id: 'revenue',
        containerSelector: '#dashboard-revenue-mount',
        requiredPermission: 'analytics.view',
        role: 'region',
        ariaLabel: 'Financial Revenue Trends'
    },
    recentOrders: {
        id: 'recent-orders',
        containerSelector: '#dashboard-recent-orders-mount',
        requiredPermission: 'orders.view',
        role: 'region',
        ariaLabel: 'Recent Orders List'
    },
    appointments: {
        id: 'appointments',
        containerSelector: '#dashboard-appointments-mount',
        requiredPermission: 'appointments.view',
        role: 'region',
        ariaLabel: 'Showroom Appointments schedule'
    },
    stockAlerts: {
        id: 'stock-alerts',
        containerSelector: '#dashboard-stock-alerts-mount',
        requiredPermission: 'products.view',
        role: 'region',
        ariaLabel: 'Inventory Alerts Warnings'
    },
    reviews: {
        id: 'reviews',
        containerSelector: '#dashboard-reviews-mount',
        requiredPermission: 'dashboard.view', // standard admin permission for feedback views
        role: 'region',
        ariaLabel: 'Product Reviews Moderation Queue'
    },
    activityFeed: {
        id: 'activity-feed',
        containerSelector: '#dashboard-activity-mount',
        requiredPermission: 'dashboard.view',
        role: 'log',
        ariaLabel: 'Live System Logs Feed'
    },
    notificationCenter: {
        id: 'notifications',
        containerSelector: '#dashboard-notifications-mount',
        requiredPermission: 'dashboard.view',
        role: 'status',
        ariaLabel: 'Alert Notifications Inbox'
    },
    quickActions: {
        id: 'quick-actions',
        containerSelector: '#dashboard-quick-actions-mount',
        requiredPermission: 'dashboard.view',
        role: 'navigation',
        ariaLabel: 'Shortcuts Quick Actions'
    },
    calendar: {
        id: 'calendar',
        containerSelector: '#dashboard-calendar-mount',
        requiredPermission: 'appointments.view',
        role: 'grid',
        ariaLabel: 'Storefront Calendar Scheduling'
    },
    systemHealth: {
        id: 'system-health',
        containerSelector: '#dashboard-system-mount',
        requiredPermission: 'dashboard.view',
        role: 'status',
        ariaLabel: 'System Status and Latencies'
    },
    shortcuts: {
        id: 'shortcuts',
        containerSelector: '#dashboard-shortcuts-mount',
        requiredPermission: 'dashboard.view',
        role: 'navigation',
        ariaLabel: 'Pinned Page Links'
    }
});
