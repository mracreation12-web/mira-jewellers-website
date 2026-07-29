/**
 * MIRA JEWELLERS — SYSTEM HEALTH & SHORTCUTS WIDGET
 * Sprint 6.5 — Technical Health Dash & Dynamic Router Shortcuts
 */

import { DashboardWidget } from '../dashboard-widget.js';
import { MockDataProvider } from '../mock-data-provider.js';

class SystemHealthWidget extends DashboardWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._dataProvider = MockDataProvider.getInstance();
    }

    render() {
        super.render();
        const health = this._dataProvider.getSystemHealth();

        this.container.innerHTML = `
            <div class="admin-health-shortcut-grid">
                <!-- PANEL 1: RAPID SHORTCUTS -->
                <section class="admin-panel admin-shortcuts-panel" aria-labelledby="shortcuts-heading">
                    <div class="admin-panel__header">
                        <h2 id="shortcuts-heading" class="admin-panel__title">Quick Navigation Shortcuts</h2>
                        <p class="admin-panel__subtitle">Fast access to admin modules</p>
                    </div>
                    <div class="admin-panel__body">
                        <div class="admin-shortcuts-grid">
                            <button type="button" class="admin-shortcut-btn" data-target-page="products" data-rbac-page="products">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                                <span>Products</span>
                            </button>
                            <button type="button" class="admin-shortcut-btn" data-target-page="collections" data-rbac-page="collections">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                                <span>Collections</span>
                            </button>
                            <button type="button" class="admin-shortcut-btn" data-target-page="media" data-rbac-page="media">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                <span>Media Library</span>
                            </button>
                            <button type="button" class="admin-shortcut-btn" data-target-page="orders" data-rbac-page="orders">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                                <span>Orders</span>
                            </button>
                            <button type="button" class="admin-shortcut-btn" data-target-page="appointments" data-rbac-page="appointments">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                <span>Appointments</span>
                            </button>
                            <button type="button" class="admin-shortcut-btn" data-target-page="customers" data-rbac-page="customers">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                                <span>Customers</span>
                            </button>
                            <button type="button" class="admin-shortcut-btn" data-target-page="analytics" data-rbac-page="analytics">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                                <span>Analytics</span>
                            </button>
                            <button type="button" class="admin-shortcut-btn" data-target-page="settings" data-rbac-page="settings">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                <span>Settings</span>
                            </button>
                        </div>
                    </div>
                </section>

                <!-- PANEL 2: SYSTEM TECHNICAL HEALTH -->
                <section class="admin-panel admin-health-panel" aria-labelledby="health-heading">
                    <div class="admin-panel__header">
                        <h2 id="health-heading" class="admin-panel__title">System Status & Environment</h2>
                        <p class="admin-panel__subtitle">Node telemetry metrics</p>
                    </div>
                    <div class="admin-panel__body">
                        <!-- Services grid -->
                        <div class="admin-health-services">
                            <div class="admin-health-service-item">
                                <span class="admin-health-dot admin-health-dot--ok"></span>
                                <span class="admin-health-name">Auth Gateway</span>
                                <span class="admin-health-val">${health.services.auth}</span>
                            </div>
                            <div class="admin-health-service-item">
                                <span class="admin-health-dot admin-health-dot--ok"></span>
                                <span class="admin-health-name">RBAC Manager</span>
                                <span class="admin-health-val">${health.services.rbac}</span>
                            </div>
                            <div class="admin-health-service-item">
                                <span class="admin-health-dot admin-health-dot--ok"></span>
                                <span class="admin-health-name">API Endpoint</span>
                                <span class="admin-health-val">${health.services.api}</span>
                            </div>
                            <div class="admin-health-service-item">
                                <span class="admin-health-dot admin-health-dot--ok"></span>
                                <span class="admin-health-name">Database Link</span>
                                <span class="admin-health-val">${health.services.database}</span>
                            </div>
                        </div>
                        <!-- Tech diagnostics -->
                        <div class="admin-health-metrics">
                            <div class="admin-metric-row">
                                <span class="admin-metric-label">CPU Utilization</span>
                                <span class="admin-metric-value">${health.metrics.cpu}</span>
                            </div>
                            <div class="admin-metric-row">
                                <span class="admin-metric-label">Memory Footprint</span>
                                <span class="admin-metric-value">${health.metrics.memory}</span>
                            </div>
                            <div class="admin-metric-row">
                                <span class="admin-metric-label">Latency / Response</span>
                                <span class="admin-metric-value">${health.metrics.network}</span>
                            </div>
                            <div class="admin-metric-row">
                                <span class="admin-metric-label">Average Server Load</span>
                                <span class="admin-metric-value">${health.metrics.load}</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        `;

        this._bindEvents();
    }

    /**
     * Intercept clicks on shortcut buttons and delegate them to the sidebar routing system.
     */
    _bindEvents() {
        const buttons = this.container.querySelectorAll('.admin-shortcut-btn');
        buttons.forEach(btn => {
            this.addTrackedListener(btn, 'click', () => {
                const targetPage = btn.dataset.targetPage;
                if (!targetPage) return;

                // Find the sidebar nav-link and trigger click to reuse the Shell's router
                const sidebarLink = document.querySelector(`.admin-nav-link[data-page="${targetPage}"]`);
                if (sidebarLink) {
                    sidebarLink.click();
                }
            });
        });
    }
}

export { SystemHealthWidget };
