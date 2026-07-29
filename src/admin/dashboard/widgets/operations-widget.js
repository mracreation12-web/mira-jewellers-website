/**
 * MIRA JEWELLERS — OPERATIONS WIDGETS
 * Sprint 6.5 — Recent Orders, Scheduling Calendar, Stock Alerts, Pending Reviews
 */

import { DashboardWidget } from '../dashboard-widget.js';
import { MockDataProvider } from '../mock-data-provider.js';

class OperationsWidget extends DashboardWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._dataProvider = MockDataProvider.getInstance();
    }

    render() {
        super.render();
        this.update();
    }

    update() {
        const orders = this._dataProvider.getRecentOrders();
        const reviews = this._dataProvider.getPendingReviews();
        const calendarEvents = this._dataProvider.getCalendarEvents();
        const alerts = this._dataProvider.getOperationalSummary().inventory.alerts;

        this.container.innerHTML = `
            <div class="admin-operations-grid">
                <!-- COLUMN 1: TRANSACTIONS & MODERATION -->
                <div class="admin-ops-col admin-ops-col--left">
                    <!-- Recent Orders Card -->
                    <section class="admin-panel admin-orders-panel" aria-labelledby="orders-heading">
                        <div class="admin-panel__header">
                            <h2 id="orders-heading" class="admin-panel__title">Recent Orders</h2>
                            <span class="admin-badge admin-badge--accent">${orders.length} total</span>
                        </div>
                        <div class="admin-panel__body overflow-x-auto">
                            <table class="admin-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Customer</th>
                                        <th>Product</th>
                                        <th>Date</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th class="text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${orders.map(order => this._generateOrderRow(order)).join('')}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <!-- Pending Reviews Mod Queue -->
                    <section class="admin-panel admin-reviews-panel" aria-labelledby="reviews-heading">
                        <div class="admin-panel__header">
                            <h2 id="reviews-heading" class="admin-panel__title">Pending Reviews</h2>
                            <span class="admin-badge admin-badge--warning">${reviews.length} pending</span>
                        </div>
                        <div class="admin-panel__body">
                            ${reviews.length === 0 
                                ? this._generateEmptyState('No pending reviews', 'Excellent job! All customer feedback moderated.')
                                : `<div class="admin-reviews-list">
                                     ${reviews.map(rev => this._generateReviewCard(rev)).join('')}
                                   </div>`
                            }
                        </div>
                    </section>
                </div>

                <!-- COLUMN 2: SCHEDULING & STOCK ALERTS -->
                <div class="admin-ops-col admin-ops-col--right">
                    <!-- Calendar & Scheduling Widget -->
                    <section class="admin-panel admin-calendar-panel" aria-labelledby="calendar-heading">
                        <div class="admin-panel__header">
                            <h2 id="calendar-heading" class="admin-panel__title">Calendar & Scheduling</h2>
                        </div>
                        <div class="admin-panel__body">
                            <!-- Premium calendar widget -->
                            <div class="admin-mini-calendar">
                                <div class="admin-calendar-header">
                                    <span class="admin-calendar-month">July 2026</span>
                                </div>
                                <div class="admin-calendar-days">
                                    <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                                </div>
                                <div class="admin-calendar-grid">
                                    <!-- Simple active calendar block -->
                                    <span class="muted">29</span><span class="muted">30</span>
                                    <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                                    <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span>
                                    <span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span>
                                    <span>20</span><span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span>
                                    <span class="today active-day">27</span><span>28</span><span>29</span><span>30</span><span>31</span>
                                    <span class="muted">1</span><span class="muted">2</span>
                                </div>
                            </div>
                            <!-- Upcoming schedule entries -->
                            <div class="admin-calendar-events">
                                <h3 class="admin-ops-subtitle">TODAY'S SCHEDULE</h3>
                                ${calendarEvents.map(evt => this._generateEventItem(evt)).join('')}
                            </div>
                        </div>
                    </section>

                    <!-- Low Stock Alerts -->
                    <section class="admin-panel admin-alerts-panel" aria-labelledby="alerts-heading">
                        <div class="admin-panel__header">
                            <h2 id="alerts-heading" class="admin-panel__title">Inventory Alerts</h2>
                        </div>
                        <div class="admin-panel__body">
                            <div class="admin-stock-alerts-list">
                                ${alerts.map(al => this._generateAlertItem(al)).join('')}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        `;

        this._bindOperationsEvents();
    }

    /**
     * Bind click events for Order status changes and Review approvals.
     */
    _bindOperationsEvents() {
        // Order Action buttons
        const confirmButtons = this.container.querySelectorAll('.admin-order-confirm-btn');
        confirmButtons.forEach(btn => {
            const orderId = btn.dataset.orderId;
            this.addTrackedListener(btn, 'click', () => {
                this._dataProvider.updateOrderStatus(orderId, 'confirmed');
                this.update();
            });
        });

        // Review Moderation buttons
        const approveButtons = this.container.querySelectorAll('.admin-review-approve');
        approveButtons.forEach(btn => {
            const revId = btn.dataset.reviewId;
            this.addTrackedListener(btn, 'click', () => {
                this._dataProvider.moderateReview(revId, 'approve');
                this.update();
            });
        });

        const rejectButtons = this.container.querySelectorAll('.admin-review-reject');
        rejectButtons.forEach(btn => {
            const revId = btn.dataset.reviewId;
            this.addTrackedListener(btn, 'click', () => {
                this._dataProvider.moderateReview(revId, 'reject');
                this.update();
            });
        });
    }

    // ─── PARTIAL TEMPLATE GENERATORS ──────────────────────────────

    _generateOrderRow(order) {
        let badgeType = 'default';
        if (order.status === 'confirmed') badgeType = 'info';
        if (order.status === 'delivered') badgeType = 'success';
        if (order.status === 'pending') badgeType = 'warning';

        const actionHtml = order.status === 'pending'
            ? `<button type="button" class="admin-btn admin-btn--mini admin-order-confirm-btn" data-order-id="${order.id}">Confirm</button>`
            : `<span class="admin-table-action-done">Verified</span>`;

        return `
            <tr>
                <td class="font-medium">#${order.id}</td>
                <td>${order.customer}</td>
                <td class="text-secondary">${order.product}</td>
                <td class="text-tertiary">${order.date}</td>
                <td class="font-medium">$${order.amount.toLocaleString()}</td>
                <td>
                    <span class="admin-badge admin-badge--${badgeType}">${order.status}</span>
                </td>
                <td class="text-right">${actionHtml}</td>
            </tr>
        `;
    }

    _generateReviewCard(review) {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        return `
            <div class="admin-review-card">
                <div class="admin-review-card__header">
                    <div>
                        <span class="admin-review-card__stars">${stars}</span>
                        <h4 class="admin-review-card__author">${review.customer}</h4>
                    </div>
                    <span class="admin-review-card__date">${review.date}</span>
                </div>
                <div class="admin-review-card__body">
                    <span class="admin-review-card__product">on ${review.product}</span>
                    <p class="admin-review-card__text">&ldquo;${review.content}&rdquo;</p>
                </div>
                <div class="admin-review-card__actions">
                    <button type="button" class="admin-btn admin-btn--mini admin-btn--outline admin-review-reject" data-review-id="${review.id}">Reject</button>
                    <button type="button" class="admin-btn admin-btn--mini admin-review-approve" data-review-id="${review.id}">Approve</button>
                </div>
            </div>
        `;
    }

    _generateEventItem(evt) {
        return `
            <div class="admin-event-item admin-event-item--${evt.type}">
                <div class="admin-event-item__time">${evt.time}</div>
                <div class="admin-event-item__body">
                    <h4 class="admin-event-item__title">${evt.title}</h4>
                    <span class="admin-event-item__client">${evt.customer}</span>
                </div>
            </div>
        `;
    }

    _generateAlertItem(alert) {
        const isCritical = alert.status === 'critical';
        const badgeClass = isCritical ? 'admin-alert-badge--critical' : 'admin-alert-badge--warning';
        return `
            <div class="admin-stock-alert">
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

    _generateEmptyState(title, desc) {
        return `
            <div class="admin-empty-state">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <p class="admin-empty-state__title">${title}</p>
                <span class="admin-empty-state__desc">${desc}</span>
            </div>
        `;
    }
}

export { OperationsWidget };
