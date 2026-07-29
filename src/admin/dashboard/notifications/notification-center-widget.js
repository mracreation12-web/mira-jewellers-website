/**
 * MIRA JEWELLERS — NOTIFICATION CENTER WIDGET
 * Sprint 6.5 — Reorganized Notifications with Priority states
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { NotificationService } from '../services/notification-service.js';

class NotificationCenterWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._notifService = NotificationService.getInstance();
        this._filter = 'all';
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._notifications = this._notifService.getNotifications();
                this.transitionTo('live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 150);
    }

    renderLive() {
        const filtered = this._notifications.filter(n => {
            if (this._filter === 'all') return true;
            return n.priority === this._filter;
        });

        const unreadCount = this._notifications.filter(n => !n.read).length;

        this.container.innerHTML = `
            <section class="admin-panel admin-notifications-panel" aria-labelledby="notif-center-heading">
                <div class="admin-panel__header">
                    <div class="admin-panel__header-left">
                        <h2 id="notif-center-heading" class="admin-panel__title">Notification Inbox</h2>
                        ${unreadCount > 0 ? `<span class="admin-notif-count-badge">${unreadCount} unread</span>` : ''}
                    </div>
                    <button type="button" class="admin-panel__action-link" id="notif-clear-all-btn">Clear All</button>
                </div>
                <div class="admin-panel__body">
                    <!-- Filters Toolbar -->
                    <div class="admin-notif-filters" role="group" aria-label="Notification priority filter">
                        <button type="button" class="admin-filter-tab ${this._filter === 'all' ? 'active' : ''}" data-prio="all">All</button>
                        <button type="button" class="admin-filter-tab ${this._filter === 'high' ? 'active' : ''}" data-prio="high">High</button>
                        <button type="button" class="admin-filter-tab ${this._filter === 'medium' ? 'active' : ''}" data-prio="medium">Medium</button>
                        <button type="button" class="admin-filter-tab ${this._filter === 'low' ? 'active' : ''}" data-prio="low">Low</button>
                    </div>

                    <!-- List -->
                    <div class="admin-notif-list">
                        ${filtered.length === 0 
                            ? `<div class="admin-empty-state">
                                 <p class="admin-empty-state__title">Inbox is clear</p>
                                 <span class="admin-empty-state__desc">No notifications match this priority filter.</span>
                               </div>`
                            : filtered.map(n => this._generateNotifItem(n)).join('')}
                    </div>
                </div>
            </section>
        `;

        this._bindEvents();
    }

    _generateNotifItem(n) {
        const dotColors = { high: 'crit', medium: 'warn', low: 'ok' };
        const dotClass = dotColors[n.priority] || 'ok';
        return `
            <div class="admin-notif-item ${n.read ? 'read' : 'unread'} animate-fade-in" data-id="${n.id}" tabindex="0" aria-label="${n.title}: ${n.message}">
                <div class="admin-notif-item__header">
                    <span class="admin-notif-item__dot admin-notif-item__dot--${dotClass}"></span>
                    <h4 class="admin-notif-item__title">${n.title}</h4>
                    <button type="button" class="admin-notif-dismiss-btn" data-dismiss-id="${n.id}" aria-label="Dismiss Notification">
                        <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                <p class="admin-notif-item__msg">${n.message}</p>
                <div class="admin-notif-item__meta">
                    <span class="admin-notif-item__prio-badge select-none">${n.priority.toUpperCase()} | ${n.category.toUpperCase()}</span>
                    ${!n.read ? `<button type="button" class="admin-notif-read-btn" data-read-id="${n.id}">Mark read</button>` : ''}
                </div>
            </div>
        `;
    }

    _bindEvents() {
        // Clear all
        const clearBtn = this.container.querySelector('#notif-clear-all-btn');
        if (clearBtn) {
            this.addTrackedListener(clearBtn, 'click', () => {
                this._notifService.clearAll();
                this.render();
            });
        }

        // Filters click
        const filters = this.container.querySelectorAll('.admin-filter-tab');
        filters.forEach(tab => {
            this.addTrackedListener(tab, 'click', () => {
                const prio = tab.dataset.prio;
                if (prio && prio !== this._filter) {
                    this._filter = prio;
                    this.render();
                }
            });
        });

        // Mark single read
        const readBtns = this.container.querySelectorAll('.admin-notif-read-btn');
        readBtns.forEach(btn => {
            const id = btn.dataset.readId;
            this.addTrackedListener(btn, 'click', (e) => {
                e.stopPropagation();
                this._notifService.markRead(id);
                this.render();
            });
        });

        // Dismiss single notif
        const dismissBtns = this.container.querySelectorAll('.admin-notif-dismiss-btn');
        dismissBtns.forEach(btn => {
            const id = btn.dataset.dismissId;
            this.addTrackedListener(btn, 'click', (e) => {
                e.stopPropagation();
                this._notifService.dismiss(id);
                this.render();
            });
        });
    }
}

export { NotificationCenterWidget };
