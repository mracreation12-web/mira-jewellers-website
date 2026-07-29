/**
 * MIRA JEWELLERS — LOW STOCK ALERTS WIDGET
 * Sprint 6.5 — Inventory Alerts & Critical Levels
 */

import { BaseWidget } from './base-widget.js';
import { InventoryService } from '../services/inventory-service.js';

class LowStockAlertsWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._alerts = InventoryService.getAlerts();
                this.transitionTo(this._alerts.length === 0 ? 'empty' : 'live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 200);
    }

    renderLive() {
        this.container.innerHTML = `
            <section class="admin-panel admin-alerts-panel" aria-labelledby="alerts-heading">
                <div class="admin-panel__header">
                    <h2 id="alerts-heading" class="admin-panel__title">Inventory Alerts</h2>
                    <span class="admin-badge admin-badge--accent" aria-label="${this._alerts.length} critical items">${this._alerts.length} alerts</span>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-stock-alerts-list">
                        ${this._alerts.map(al => this._generateAlertItem(al)).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    _generateAlertItem(alert) {
        const isCritical = alert.status === 'critical';
        const badgeClass = isCritical ? 'admin-alert-badge--critical' : 'admin-alert-badge--warning';
        return `
            <div class="admin-stock-alert animate-fade-in" tabindex="0" aria-label="Stock Alert for ${alert.product}: ${alert.stock} remaining">
                <div class="admin-stock-alert__info">
                    <h4 class="admin-stock-alert__title">${alert.product}</h4>
                    <span class="admin-stock-alert__price">Retail Value: ${alert.price}</span>
                </div>
                <div class="admin-stock-alert__status">
                    <span class="admin-alert-badge ${badgeClass}">${alert.stock} left</span>
                </div>
            </div>
        `;
    }
}

export { LowStockAlertsWidget };
