/**
 * MIRA JEWELLERS — CALENDAR SCHEDULER WIDGET
 * Sprint 6.5 — Calendar grid representation
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { CalendarService } from '../services/calendar-service.js';

class CalendarWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._events = CalendarService.getEvents();
                this.transitionTo('live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 150);
    }

    renderLive() {
        this.container.innerHTML = `
            <section class="admin-panel admin-calendar-panel" aria-labelledby="calendar-widget-heading">
                <div class="admin-panel__header">
                    <h2 id="calendar-widget-heading" class="admin-panel__title">Showroom Calendar</h2>
                    <span class="admin-badge admin-badge--info">July 2026</span>
                </div>
                <div class="admin-panel__body">
                    <!-- Calendar Grid -->
                    <div class="admin-mini-calendar">
                        <div class="admin-calendar-days">
                            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                        </div>
                        <div class="admin-calendar-grid" role="grid" aria-label="July 2026">
                            <span class="muted" role="gridcell" aria-label="June 29">29</span>
                            <span class="muted" role="gridcell" aria-label="June 30">30</span>
                            <span role="gridcell" aria-label="July 1">1</span>
                            <span role="gridcell" aria-label="July 2">2</span>
                            <span role="gridcell" aria-label="July 3">3</span>
                            <span role="gridcell" aria-label="July 4">4</span>
                            <span role="gridcell" aria-label="July 5">5</span>
                            <span role="gridcell" aria-label="July 6">6</span>
                            <span role="gridcell" aria-label="July 7">7</span>
                            <span role="gridcell" aria-label="July 8">8</span>
                            <span role="gridcell" aria-label="July 9">9</span>
                            <span role="gridcell" aria-label="July 10">10</span>
                            <span role="gridcell" aria-label="July 11">11</span>
                            <span role="gridcell" aria-label="July 12">12</span>
                            <span role="gridcell" aria-label="July 13">13</span>
                            <span role="gridcell" aria-label="July 14">14</span>
                            <span role="gridcell" aria-label="July 15">15</span>
                            <span role="gridcell" aria-label="July 16">16</span>
                            <span role="gridcell" aria-label="July 17">17</span>
                            <span role="gridcell" aria-label="July 18">18</span>
                            <span role="gridcell" aria-label="July 19">19</span>
                            <span role="gridcell" aria-label="July 20">20</span>
                            <span role="gridcell" aria-label="July 21">21</span>
                            <span role="gridcell" aria-label="July 22">22</span>
                            <span role="gridcell" aria-label="July 23">23</span>
                            <span role="gridcell" aria-label="July 24">24</span>
                            <span role="gridcell" aria-label="July 25">25</span>
                            <span role="gridcell" aria-label="July 26">26</span>
                            <span class="today" role="gridcell" aria-label="Today, July 27">27</span>
                            <span role="gridcell" aria-label="July 28">28</span>
                            <span role="gridcell" aria-label="July 29">29</span>
                            <span role="gridcell" aria-label="July 30">30</span>
                            <span role="gridcell" aria-label="July 31">31</span>
                            <span class="muted" role="gridcell" aria-label="August 1">1</span>
                            <span class="muted" role="gridcell" aria-label="August 2">2</span>
                        </div>
                    </div>

                    <!-- Upcoming Schedule -->
                    <div class="admin-calendar-upcoming-list">
                        <h3 class="admin-ops-subtitle">Calendar Event Flags</h3>
                        <div class="admin-calendar-events">
                            ${this._events.map(evt => this._generateEventItem(evt)).join('')}
                        </div>
                    </div>
                </div>
            </section>
        `;

        this._bindEvents();
    }

    _generateEventItem(evt) {
        return `
            <div class="admin-event-item admin-event-item--${evt.type} animate-fade-in" tabindex="0" data-page="${evt.page || ''}">
                <div class="admin-event-item__time">${evt.time}</div>
                <div class="admin-event-item__body">
                    <h4 class="admin-event-item__title">${evt.title}</h4>
                    <span class="admin-event-item__client">${evt.customer}</span>
                </div>
            </div>
        `;
    }

    _bindEvents() {
        const events = this.container.querySelectorAll('.admin-event-item');
        events.forEach(item => {
            const page = item.dataset.page;
            if (page) {
                this.addTrackedListener(item, 'click', () => {
                    const link = document.querySelector(`.admin-nav-link[data-page="${page}"]`);
                    if (link) link.click();
                });
            }
        });
    }
}

export { CalendarWidget };
