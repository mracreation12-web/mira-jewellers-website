/**
 * MIRA JEWELLERS — UPCOMING APPOINTMENTS WIDGET
 * Sprint 6.5 — Timeline of consults, trials, and custom appointments
 */

import { BaseWidget } from './base-widget.js';
import { CalendarService } from '../services/calendar-service.js';

class UpcomingAppointmentsWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._events = CalendarService.getEvents().filter(e => e.type !== 'holiday');
                this.transitionTo(this._events.length === 0 ? 'empty' : 'live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 150);
    }

    renderLive() {
        this.container.innerHTML = `
            <section class="admin-panel admin-appointments-timeline-panel" aria-labelledby="appointments-timeline-heading">
                <div class="admin-panel__header">
                    <h2 id="appointments-timeline-heading" class="admin-panel__title">Upcoming Client Schedule</h2>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-calendar-events">
                        ${this._events.map(evt => this._generateEventItem(evt)).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    _generateEventItem(evt) {
        return `
            <div class="admin-event-item admin-event-item--${evt.type} animate-fade-in" tabindex="0" aria-label="${evt.title} with ${evt.customer} at ${evt.time}">
                <div class="admin-event-item__time">${evt.time}</div>
                <div class="admin-event-item__body">
                    <h4 class="admin-event-item__title">${evt.title}</h4>
                    <span class="admin-event-item__client">${evt.customer} (${evt.status})</span>
                </div>
            </div>
        `;
    }
}

export { UpcomingAppointmentsWidget };
