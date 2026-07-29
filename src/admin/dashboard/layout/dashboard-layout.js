/**
 * MIRA JEWELLERS — DASHBOARD LAYOUT
 * Sprint 6.5 — Reorganized Grid Framework & Initialization
 */

import { WIDGET_CONFIGS } from '../models/widget-config.js';
import { RoleContext } from '../../rbac/role-context.js';
import { SessionManager } from '../../auth/session-manager.js';

// Import All Widgets
import { WelcomeBannerWidget } from '../widgets/welcome-banner-widget.js';
import { StatisticsWidget } from '../statistics/statistics-widget.js';
import { RevenueChartWidget } from '../charts/revenue-chart-widget.js';
import { PerformanceChartsWidget } from '../charts/performance-charts-widget.js';
import { RecentOrdersTableWidget } from '../tables/recent-orders-table-widget.js';
import { UpcomingAppointmentsWidget } from '../widgets/upcoming-appointments-widget.js';
import { LowStockAlertsWidget } from '../widgets/low-stock-alerts-widget.js';
import { PendingReviewsWidget } from '../widgets/pending-reviews-widget.js';
import { ActivityFeedWidget } from '../activity/activity-feed-widget.js';
import { NotificationCenterWidget } from '../notifications/notification-center-widget.js';
import { QuickActionsWidget } from '../quick-actions/quick-actions-widget.js';
import { CalendarWidget } from '../calendar/calendar-widget.js';
import { SystemHealthWidget } from '../health/system-health-widget.js';
import { ShortcutsWidget } from '../widgets/shortcuts-widget.js';

class DashboardLayout {
    constructor() {
        this._activeWidgets = new Map();
        this._mounted = false;

        // Association registry mapping config IDs to their widget classes
        this._widgetClasses = {
            'welcome': WelcomeBannerWidget,
            'statistics': StatisticsWidget,
            'revenue': RevenueChartWidget,
            'performance': PerformanceChartsWidget,
            'recent-orders': RecentOrdersTableWidget,
            'appointments': UpcomingAppointmentsWidget,
            'stock-alerts': LowStockAlertsWidget,
            'reviews': PendingReviewsWidget,
            'activity-feed': ActivityFeedWidget,
            'notifications': NotificationCenterWidget,
            'quick-actions': QuickActionsWidget,
            'calendar': CalendarWidget,
            'system-health': SystemHealthWidget,
            'shortcuts': ShortcutsWidget
        };
    }

    /**
     * Mount the luxury grid shell and initialize authorized widgets.
     * @param {HTMLElement} container — The `.admin-dashboard` parent DOM element
     */
    mount(container) {
        if (this._mounted) return;
        if (!container) return;

        // Inject the CSS Grid Dashboard structure
        container.innerHTML = `
            <div class="admin-dashboard-wrapper">
                <!-- Row 1: Welcome Banner -->
                <div id="dashboard-welcome-mount" class="dashboard-mount-point"></div>

                <!-- Row 2: Statistics Grid (6 Cards) -->
                <div id="dashboard-stats-mount" class="dashboard-mount-point"></div>

                <!-- Row 3: Revenue Overview & Performance funnels (2-Col) -->
                <div class="admin-revenue-grid">
                    <div id="dashboard-revenue-mount" class="dashboard-mount-point"></div>
                    <div id="dashboard-performance-mount" class="dashboard-mount-point"></div>
                </div>

                <!-- Row 4: Recent Orders, Appointments, Low Stock, Reviews -->
                <div class="admin-operations-grid">
                    <!-- Left Ops Column -->
                    <div class="admin-ops-col">
                        <div id="dashboard-recent-orders-mount" class="dashboard-mount-point"></div>
                        <div id="dashboard-reviews-mount" class="dashboard-mount-point"></div>
                    </div>
                    <!-- Right Ops Column -->
                    <div class="admin-ops-col">
                        <div id="dashboard-calendar-mount" class="dashboard-mount-point"></div>
                        <div id="dashboard-appointments-mount" class="dashboard-mount-point"></div>
                        <div id="dashboard-stock-alerts-mount" class="dashboard-mount-point"></div>
                    </div>
                </div>

                <!-- Row 5: Notifications & Activity Log -->
                <div class="admin-activity-grid">
                    <div id="dashboard-notifications-mount" class="dashboard-mount-point"></div>
                    <div id="dashboard-activity-mount" class="dashboard-mount-point"></div>
                </div>

                <!-- Row 6: Quick Actions & Pinned Shortcuts & Diagnostics -->
                <div class="admin-health-shortcut-grid">
                    <div class="admin-ops-col">
                        <div id="dashboard-quick-actions-mount" class="dashboard-mount-point"></div>
                        <div id="dashboard-shortcuts-mount" class="dashboard-mount-point"></div>
                    </div>
                    <div id="dashboard-system-mount" class="dashboard-mount-point"></div>
                </div>
            </div>
        `;

        const session = SessionManager.getInstance();
        const user = session.getUser();
        const rc = RoleContext.getInstance();

        // Instantiate and render widgets based on permissions
        Object.entries(WIDGET_CONFIGS).forEach(([key, config]) => {
            const el = container.querySelector(config.containerSelector);
            if (!el) return;

            // RBAC permission check
            if (!rc.hasPermission(config.requiredPermission)) {
                el.style.display = 'none';
                return;
            }

            el.style.display = '';

            const WidgetClass = this._widgetClasses[config.id];
            if (WidgetClass) {
                try {
                    const inst = new WidgetClass(el, config);
                    inst.render(user);
                    this._activeWidgets.set(config.id, inst);
                } catch (err) {
                    console.error(`[DashboardLayout] Failed to mount widget "${config.id}":`, err);
                }
            }
        });

        this._mounted = true;
    }

    /**
     * Destroy all widgets and clear layout variables.
     */
    unmount() {
        if (!this._mounted) return;

        this._activeWidgets.forEach(widget => {
            try {
                widget.destroy();
            } catch (_) {}
        });
        this._activeWidgets.clear();
        this._mounted = false;
    }
}

export { DashboardLayout };
