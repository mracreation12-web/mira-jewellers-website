/**
 * MIRA JEWELLERS — SYSTEM HEALTH DIAGNOSTICS WIDGET
 * Sprint 6.5 — Telemetry Diagnostic Indicators
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { DashboardService } from '../services/dashboard-service.js';

class SystemHealthWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._health = DashboardService.getSystemHealth();
                this.transitionTo('live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 100);
    }

    renderLive() {
        const h = this._health;
        this.container.innerHTML = `
            <section class="admin-panel admin-health-panel" aria-labelledby="system-health-heading">
                <div class="admin-panel__header">
                    <div>
                        <h2 id="system-health-heading" class="admin-panel__title">Console Infrastructure Health</h2>
                        <p class="admin-panel__subtitle">Core components connectivity status</p>
                    </div>
                </div>
                <div class="admin-panel__body">
                    <!-- Status Indicators -->
                    <div class="admin-health-services">
                        <div class="admin-health-service-item" tabindex="0" aria-label="Authentication: ${h.services.auth}">
                            <span class="admin-health-dot admin-health-dot--ok"></span>
                            <span class="admin-health-name">Authentication</span>
                            <span class="admin-health-val">${h.services.auth}</span>
                        </div>
                        <div class="admin-health-service-item" tabindex="0" aria-label="RBAC Layer: ${h.services.rbac}">
                            <span class="admin-health-dot admin-health-dot--ok"></span>
                            <span class="admin-health-name">RBAC Shield</span>
                            <span class="admin-health-val">${h.services.rbac}</span>
                        </div>
                        <div class="admin-health-service-item" tabindex="0" aria-label="Database connectivity: ${h.services.database}">
                            <span class="admin-health-dot admin-health-dot--ok"></span>
                            <span class="admin-health-name">Database Connection</span>
                            <span class="admin-health-val">${h.services.database}</span>
                        </div>
                        <div class="admin-health-service-item" tabindex="0" aria-label="API Link: ${h.services.api}">
                            <span class="admin-health-dot admin-health-dot--ok"></span>
                            <span class="admin-health-name">API Server</span>
                            <span class="admin-health-val">${h.services.api}</span>
                        </div>
                        <div class="admin-health-service-item" tabindex="0" aria-label="Media storage: ${h.services.media}">
                            <span class="admin-health-dot admin-health-dot--ok"></span>
                            <span class="admin-health-name">Media Assets</span>
                            <span class="admin-health-val">${h.services.media}</span>
                        </div>
                        <div class="admin-health-service-item" tabindex="0" aria-label="Storage allocation: ${h.services.storage}">
                            <span class="admin-health-dot admin-health-dot--ok"></span>
                            <span class="admin-health-name">Secure Storage</span>
                            <span class="admin-health-val">${h.services.storage}</span>
                        </div>
                    </div>

                    <!-- Environment Telemetry -->
                    <div class="admin-health-metrics">
                        <div class="admin-metric-row" tabindex="0" aria-label="CPU usage ${h.telemetry.cpu}">
                            <span class="admin-metric-label">CPU Load</span>
                            <span class="admin-metric-value">${h.telemetry.cpu}</span>
                        </div>
                        <div class="admin-metric-row" tabindex="0" aria-label="Memory usage ${h.telemetry.memory}">
                            <span class="admin-metric-label">Memory Allocation</span>
                            <span class="admin-metric-value">${h.telemetry.memory}</span>
                        </div>
                        <div class="admin-metric-row" tabindex="0" aria-label="API Latency ${h.telemetry.ping}">
                            <span class="admin-metric-label">Console Ping Latency</span>
                            <span class="admin-metric-value">${h.telemetry.ping}</span>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}

export { SystemHealthWidget };
