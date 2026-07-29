/**
 * MIRA JEWELLERS — DASHBOARD SERVICE
 * Sprint 6.5 — Core UI Status & Welcome Data Orchestrator
 */

class DashboardService {
    static getWelcomeData(user) {
        const hour = new Date().getHours();
        let greeting = 'Good evening';
        if (hour < 12) greeting = 'Good morning';
        else if (hour < 17) greeting = 'Good afternoon';

        return {
            greeting,
            adminName: user?.displayName || 'Administrator',
            roleLabel: user?.roleLabel || 'Super Admin',
            storeName: 'Mira Jewellers Flagship',
            currentDate: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }),
            systemHealth: '100%'
        };
    }

    static getSystemHealth() {
        return {
            services: {
                auth: 'Operational',
                rbac: 'Operational',
                storage: 'Operational',
                media: 'Operational',
                products: 'Operational',
                database: 'Connected',
                api: 'Connected'
            },
            telemetry: {
                cpu: '1.8%',
                memory: '12.8 MB / 512 MB',
                ping: '14ms',
                load: '0.02'
            }
        };
    }

    static getShortcuts() {
        return [
            { label: 'Products', target: 'products', permission: 'products.view' },
            { label: 'Collections', target: 'collections', permission: 'collections.view' },
            { label: 'Media Library', target: 'media', permission: 'media.view' },
            { label: 'Orders', target: 'orders', permission: 'orders.view' },
            { label: 'Appointments', target: 'appointments', permission: 'appointments.view' },
            { label: 'Customers', target: 'customers', permission: 'customers.view' },
            { label: 'Analytics', target: 'analytics', permission: 'analytics.view' },
            { label: 'Settings', target: 'settings', permission: 'settings.view' }
        ];
    }
}

export { DashboardService };
