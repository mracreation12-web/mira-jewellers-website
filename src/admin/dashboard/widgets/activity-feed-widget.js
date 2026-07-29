/**
 * MIRA JEWELLERS — ACTIVITY FEED & NOTIFICATIONS WIDGET
 * Sprint 6.5 — Interactive Operations Feeds
 */

import { DashboardWidget } from '../dashboard-widget.js';
import { MockDataProvider } from '../mock-data-provider.js';

class ActivityFeedWidget extends DashboardWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._dataProvider = MockDataProvider.getInstance();
        this._activeFilter = 'all';
    }

    render() {
        super.render();
        this.update();
    }

    update() {
        const activities = this._dataProvider.getActivityFeed();
        const rawNotifications = this._dataProvider.getNotifications();

        // Apply notification priority filter
        const filteredNotes = rawNotifications.filter(note => {
            if (this._activeFilter === 'all') return true;
            return note.priority === this._activeFilter;
        });

        const unreadCount = rawNotifications.filter(n => !n.read).length;

        this.container.innerHTML = `
            <div class="admin-activity-grid">
                <!-- PANEL 1: NOTIFICATION CENTER -->
                <section class="admin-panel admin-notifications-panel" aria-labelledby="notif-heading">
                    <div class="admin-panel__header">
                        <div class="admin-panel__header-left">
                            <h2 id="notif-heading" class="admin-panel__title">Notification Center</h2>
                            ${unreadCount > 0 ? `<span class="admin-notif-count-badge">${unreadCount} unread</span>` : ''}
                        </div>
                        <div class="admin-notif-header-actions">
                            <button type="button" class="admin-panel__action-link" id="clear-all-notifs-btn">Clear All</button>
                        </div>
                    </div>
                    
                    <div class="admin-panel__body">
                        <!-- Priority Filter Tabs -->
                        <div class="admin-notif-filters">
                            <button type="button" class="admin-filter-tab ${this._activeFilter === 'all' ? 'active' : ''}" data-filter="all">All</button>
                            <button type="button" class="admin-filter-tab ${this._activeFilter === 'high' ? 'active' : ''}" data-filter="high">High</button>
                            <button type="button" class="admin-filter-tab ${this._activeFilter === 'medium' ? 'active' : ''}" data-filter="medium">Medium</button>
                            <button type="button" class="admin-filter-tab ${this._activeFilter === 'low' ? 'active' : ''}" data-filter="low">Low</button>
                        </div>

                        <!-- Notifications list -->
                        <div class="admin-notif-list">
                            ${filteredNotes.length === 0 
                                ? this._generateEmptyState('No notifications found', 'You have caught up with all activities.')
                                : filteredNotes.map(n => this._generateNotifItem(n)).join('')}
                        </div>
                    </div>
                </section>

                <!-- PANEL 2: SYSTEM ACTIVITY FEED -->
                <section class="admin-panel admin-activity-panel" aria-labelledby="activity-heading">
                    <div class="admin-panel__header">
                        <div>
                            <h2 id="activity-heading" class="admin-panel__title">Live System Logs</h2>
                            <p class="admin-panel__subtitle">Real-time admin operational audit log</p>
                        </div>
                    </div>
                    <div class="admin-panel__body">
                        <div class="admin-timeline">
                            ${activities.map(act => this._generateActivityItem(act)).join('')}
                        </div>
                    </div>
                </section>
            </div>
        `;

        this._bindEvents();
    }

    /**
     * Bind listeners for clearing all, filtering, and reading single items.
     */
    _bindEvents() {
        // Clear all button
        const clearBtn = this.container.querySelector('#clear-all-notifs-btn');
        if (clearBtn) {
            this.addTrackedListener(clearBtn, 'click', () => {
                this._dataProvider.clearAllNotifications();
                this.update();
            });
        }

        // Individual mark-read clicks
        const notifItems = this.container.querySelectorAll('.admin-notif-item[data-notif-id]');
        notifItems.forEach(item => {
            this.addTrackedListener(item, 'click', () => {
                const id = item.dataset.notifId;
                this._dataProvider.markNotificationRead(id);
                this.update();
            });
        });

        // Filter tabs
        const filterTabs = this.container.querySelectorAll('.admin-filter-tab');
        filterTabs.forEach(tab => {
            this.addTrackedListener(tab, 'click', () => {
                const filter = tab.dataset.filter;
                if (filter && filter !== this._activeFilter) {
                    this._activeFilter = filter;
                    this.update();
                }
            });
        });
    }

    // ─── TEMPLATE PARTIAL GENERATORS ──────────────────────────────

    _generateNotifItem(n) {
        const priorityColors = { high: 'crit', medium: 'warn', low: 'ok' };
        const dotClass = priorityColors[n.priority] || 'ok';
        return `
            <div class="admin-notif-item ${n.read ? 'read' : 'unread'}" data-notif-id="${n.id}">
                <div class="admin-notif-item__header">
                    <span class="admin-notif-item__dot admin-notif-item__dot--${dotClass}"></span>
                    <h4 class="admin-notif-item__title">${n.title}</h4>
                    <span class="admin-notif-item__time">${n.time}</span>
                </div>
                <p class="admin-notif-item__msg">${n.message}</p>
                <div class="admin-notif-item__meta">
                    <span class="admin-notif-item__prio-badge select-none">${n.priority.toUpperCase()}</span>
                    ${!n.read ? `<span class="admin-notif-item__action">Mark read</span>` : ''}
                </div>
            </div>
        `;
    }

    _generateActivityItem(act) {
        const icons = {
            order: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
            auth: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
            appointment: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
            media: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
            product: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
            stock: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
            system: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
        };

        const iconHtml = icons[act.type] || icons.system;

        return `
            <div class="admin-timeline-item">
                <div class="admin-timeline-item__icon admin-timeline-item__icon--${act.type}">
                    ${iconHtml}
                </div>
                <div class="admin-timeline-item__body">
                    <p class="admin-timeline-item__text">${act.message}</p>
                    <span class="admin-timeline-item__time">${act.time}</span>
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

export { ActivityFeedWidget };
