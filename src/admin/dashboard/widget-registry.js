/**
 * MIRA JEWELLERS — DASHBOARD WIDGET REGISTRY
 * Sprint 6.5 — Centralized Widget Registration & Permission Guards
 */

import { RoleContext } from '../rbac/role-context.js';
import { WelcomeWidget } from './widgets/welcome-widget.js';
import { StatsWidget } from './widgets/stats-widget.js';
import { RevenueWidget } from './widgets/revenue-widget.js';
import { OperationsWidget } from './widgets/operations-widget.js';
import { ActivityFeedWidget } from './widgets/activity-feed-widget.js';
import { SystemHealthWidget } from './widgets/system-health-widget.js';

class WidgetRegistry {
    constructor() {
        /**
         * List of all available dashboard widgets, their classes,
         * target DOM container selectors, and required view permissions.
         */
        this._widgetDefinitions = [
            {
                id: 'welcome',
                WidgetClass: WelcomeWidget,
                containerSelector: '#dashboard-welcome-mount',
                requiredPermission: 'dashboard.view'
            },
            {
                id: 'stats',
                WidgetClass: StatsWidget,
                containerSelector: '#dashboard-stats-mount',
                requiredPermission: 'dashboard.view'
            },
            {
                id: 'revenue',
                WidgetClass: RevenueWidget,
                containerSelector: '#dashboard-revenue-mount',
                requiredPermission: 'analytics.view'
            },
            {
                id: 'operations',
                WidgetClass: OperationsWidget,
                containerSelector: '#dashboard-operations-mount',
                requiredPermission: 'dashboard.view'
            },
            {
                id: 'activity-feed',
                WidgetClass: ActivityFeedWidget,
                containerSelector: '#dashboard-activity-mount',
                requiredPermission: 'dashboard.view'
            },
            {
                id: 'system-health',
                WidgetClass: SystemHealthWidget,
                containerSelector: '#dashboard-system-mount',
                requiredPermission: 'dashboard.view'
            }
        ];

        /** Map holding active widget instances */
        this._activeWidgets = new Map();
    }

    /**
     * Instantiate and mount all widgets the user is authorized to see.
     * @param {Object} user — The current logged-in user context
     */
    initializeWidgets(user) {
        const roleContext = RoleContext.getInstance();

        this._widgetDefinitions.forEach(def => {
            const container = document.querySelector(def.containerSelector);
            if (!container) return;

            // RBAC Guard check
            const isAuthorized = roleContext.hasPermission(def.requiredPermission);
            if (!isAuthorized) {
                // If not authorized, ensure container is hidden from view
                container.style.display = 'none';
                return;
            }

            // Restore display style block
            container.style.display = '';

            try {
                // Instantiate widget
                const widgetInstance = new def.WidgetClass(container);
                widgetInstance.render(user);
                
                this._activeWidgets.set(def.id, widgetInstance);
            } catch (err) {
                console.error(`[WidgetRegistry] Failed to initialize widget "${def.id}":`, err);
            }
        });
    }

    /**
     * Clear and destroy all active widget instances (freeing memory and listeners).
     */
    destroyWidgets() {
        this._activeWidgets.forEach(widget => {
            try {
                widget.destroy();
            } catch (err) {
                console.error('[WidgetRegistry] Error destroying widget:', err);
            }
        });
        this._activeWidgets.clear();
    }
}

export { WidgetRegistry };
