/**
 * MIRA JEWELLERS — RECENT ORDERS TABLE WIDGET
 * Sprint 6.5 — Luxury table representation
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { OrderService } from '../services/order-service.js';

class RecentOrdersTableWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._orders = OrderService.getOrders();
                this.transitionTo(this._orders.length === 0 ? 'empty' : 'live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 200);
    }

    renderLive() {
        this.container.innerHTML = `
            <section class="admin-panel admin-orders-panel" aria-labelledby="recent-orders-heading">
                <div class="admin-panel__header">
                    <div>
                        <h2 id="recent-orders-heading" class="admin-panel__title">Recent Order Transactions</h2>
                        <p class="admin-panel__subtitle">Latest showroom purchases and custom orders</p>
                    </div>
                </div>
                <div class="admin-panel__body overflow-x-auto">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Customer</th>
                                <th>Item details</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this._orders.map(o => this._generateRow(o)).join('')}
                        </tbody>
                    </table>
                    
                    <!-- Table Pagination Placeholder -->
                    <div class="admin-table-pagination" role="navigation" aria-label="Table pagination">
                        <span class="admin-pagination-info">Showing 1 to ${this._orders.length} of ${this._orders.length} orders</span>
                        <div class="admin-pagination-controls">
                            <button type="button" class="admin-btn admin-btn--mini admin-btn--outline" disabled aria-label="Previous Page">Prev</button>
                            <button type="button" class="admin-btn admin-btn--mini admin-btn--outline" disabled aria-label="Next Page">Next</button>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    _generateRow(o) {
        let tag = 'default';
        if (o.status === 'confirmed') tag = 'info';
        if (o.status === 'delivered') tag = 'success';
        if (o.status === 'pending') tag = 'warning';
        
        return `
            <tr tabindex="0" class="admin-table-row animate-fade-in" aria-label="Order #${o.id} by ${o.customer} for ${o.product}">
                <td class="font-medium">#${o.id}</td>
                <td>${o.customer}</td>
                <td class="text-secondary">${o.product}</td>
                <td class="text-tertiary">${o.date}</td>
                <td class="font-medium">${o.amount}</td>
                <td>
                    <span class="admin-badge admin-badge--${tag}">${o.status}</span>
                </td>
            </tr>
        `;
    }
}

export { RecentOrdersTableWidget };
