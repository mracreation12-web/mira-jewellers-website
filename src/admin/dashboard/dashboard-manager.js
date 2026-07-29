/**
 * MIRA JEWELLERS — DASHBOARD MANAGER
 * Sprint 6.5 — Centralized Dashboard Layout & Lifecycle Manager
 *
 * Mounts the high-fidelity CSS Grid layout and coordinates
 * widget initialization and destruction based on the active page.
 */

import { WidgetRegistry } from './widget-registry.js';
import { SessionManager } from '../auth/session-manager.js';

class DashboardManager {
    static _instance = null;

    static getInstance() {
        if (!DashboardManager._instance) {
            DashboardManager._instance = new DashboardManager();
        }
        return DashboardManager._instance;
    }

    constructor() {
        if (DashboardManager._instance) {
            throw new Error('DashboardManager is a singleton. Use getInstance().');
        }

        this._registry = new WidgetRegistry();
        this._mounted = false;
    }

    /**
     * Mount the luxury grid structure and load all authorized widgets.
     * @param {HTMLElement} dashboardContainer — Target `.admin-dashboard` element
     */
    mount(dashboardContainer) {
        if (this._mounted) return;
        if (!dashboardContainer) return;

        // Inject modern dashboard grid framework
        dashboardContainer.innerHTML = `
            <div class="admin-dashboard-wrapper">
                <!-- Welcome Banner Mount -->
                <div id="dashboard-welcome-mount" class="dashboard-mount-point"></div>

                <!-- Stats Grid Mount -->
                <div id="dashboard-stats-mount" class="dashboard-mount-point"></div>

                <!-- Revenue/Performance Mount -->
                <div id="dashboard-revenue-mount" class="dashboard-mount-point"></div>

                <!-- Operations Mount (Orders, Calendar, Stock, Reviews) -->
                <div id="dashboard-operations-mount" class="dashboard-mount-point"></div>

                <!-- Activities & Notifications Mount -->
                <div id="dashboard-activity-mount" class="dashboard-mount-point"></div>

                <!-- System Health & Shortcuts Mount -->
                <div id="dashboard-system-mount" class="dashboard-mount-point"></div>
            </div>
        `;

        // Fetch current authenticated user
        const sessionManager = SessionManager.getInstance();
        const user = sessionManager.getUser();

        // Initialize widgets
        this._registry.initializeWidgets(user);
        this._mounted = true;
    }

    /**
     * Unmount all dashboard widgets and clear active grid references.
     * Prevents memory leaks and duplicate listeners.
     */
    unmount() {
        if (!this._mounted) return;

        this._registry.destroyWidgets();
        this._mounted = false;
    }
}

export { DashboardManager };
