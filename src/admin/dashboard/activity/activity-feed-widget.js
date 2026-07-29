/**
 * MIRA JEWELLERS — ACTIVITY FEED TIMELINE WIDGET
 * Sprint 6.5 — Timeline logging representation
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { ActivityService } from '../services/activity-service.js';

class ActivityFeedWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._activities = ActivityService.getActivities();
                this.transitionTo(this._activities.length === 0 ? 'empty' : 'live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 200);
    }

    renderLive() {
        this.container.innerHTML = `
            <section class="admin-panel admin-activity-panel" aria-labelledby="activity-feed-heading">
                <div class="admin-panel__header">
                    <div>
                        <h2 id="activity-feed-heading" class="admin-panel__title">Live Console Log</h2>
                        <p class="admin-panel__subtitle">Real-time administrator audit logs</p>
                    </div>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-timeline">
                        ${this._activities.map(act => this._generateItem(act)).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    _generateItem(act) {
        const icons = {
            product: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
            order: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
            auth: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
            collection: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>',
            system: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
        };

        const iconHtml = icons[act.type] || icons.system;

        return `
            <div class="admin-timeline-item animate-fade-in" tabindex="0" aria-label="${act.actor}: ${act.action} (${act.timestamp})">
                <div class="admin-timeline-item__icon admin-timeline-item__icon--${act.type}">
                    ${iconHtml}
                </div>
                <div class="admin-timeline-item__body">
                    <p class="admin-timeline-item__text">
                        <strong class="text-primary">${act.actor}</strong> ${act.action}
                    </p>
                    <span class="admin-timeline-item__time">${act.timestamp}</span>
                </div>
            </div>
        `;
    }

    renderEmpty() {
        this.container.innerHTML = `
            <section class="admin-panel admin-activity-panel" aria-labelledby="activity-feed-heading">
                <div class="admin-panel__header">
                    <h2 id="activity-feed-heading" class="admin-panel__title">Live Console Log</h2>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-empty-state">
                        <p class="admin-empty-state__title">Timeline is empty</p>
                        <span class="admin-empty-state__desc">No administrative operations logged recently.</span>
                    </div>
                </div>
            </section>
        `;
    }
}

export { ActivityFeedWidget };
