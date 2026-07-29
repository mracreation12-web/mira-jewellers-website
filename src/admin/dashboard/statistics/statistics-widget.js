/**
 * MIRA JEWELLERS — STATISTICS CARDS WIDGET
 * Sprint 6.5 — Reorganized Stats Cards & States
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { StatisticsService } from '../services/statistics-service.js';

class StatisticsWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        // Simulate Loading latency
        setTimeout(() => {
            try {
                this._stats = StatisticsService.getStats();
                this.transitionTo(this._stats.length === 0 ? 'empty' : 'live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 300);
    }

    renderLive() {
        this.container.innerHTML = `
            <div class="admin-stats-grid animate-fade-in-cards">
                ${this._stats.map(card => this._generateCardHtml(card)).join('')}
            </div>
        `;

        this._animateNumbers();
    }

    _generateCardHtml(card) {
        const isUp = card.trend === 'up';
        const trendClass = isUp ? 'admin-stat-card__trend--up' : 'admin-stat-card__trend--down';
        const trendArrow = isUp 
            ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>'
            : '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';

        const icons = {
            revenue: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
            orders: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
            products: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
            customers: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
            inventory: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>',
            appointments: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
        };

        const iconHtml = icons[card.icon] || '';

        return `
            <div class="admin-stat-card" data-stat-id="${card.id}" tabindex="0" aria-label="${card.title}: ${card.value}">
                <div class="admin-stat-card__header">
                    <div class="admin-stat-card__icon admin-stat-card__icon--${card.id}">
                        ${iconHtml}
                    </div>
                </div>
                <div class="admin-stat-card__body">
                    <span class="admin-stat-card__label">${card.title}</span>
                    <span class="admin-stat-card__value" data-value="${card.value}">&mdash;</span>
                    <div class="admin-stat-card__footer">
                        <span class="admin-stat-card__trend ${trendClass}">
                            ${trendArrow} ${card.change}
                        </span>
                        <span class="admin-stat-card__period">${card.comparison}</span>
                    </div>
                </div>
            </div>
        `;
    }

    _animateNumbers() {
        const valElements = this.container.querySelectorAll('.admin-stat-card__value');
        valElements.forEach(el => {
            const rawVal = el.dataset.value;
            const numericString = rawVal.replace(/[^0-9.]/g, '');
            const floatVal = parseFloat(numericString);
            if (isNaN(floatVal)) {
                el.textContent = rawVal;
                return;
            }

            const prefix = rawVal.startsWith('$') ? '$' : '';
            const suffix = rawVal.endsWith('%') ? '%' : '';
            const isFloat = numericString.includes('.');

            let current = 0;
            const duration = 600;
            const interval = 16;
            const step = (floatVal / (duration / interval));

            const timer = setInterval(() => {
                current += step;
                if (current >= floatVal) {
                    el.textContent = rawVal;
                    clearInterval(timer);
                } else {
                    const displayVal = isFloat ? current.toFixed(2) : Math.floor(current).toLocaleString();
                    el.textContent = `${prefix}${displayVal}${suffix}`;
                }
            }, interval);
        });
    }

    renderLoading() {
        this.container.innerHTML = `
            <div class="admin-stats-grid">
                ${Array(6).fill(0).map(() => `
                    <div class="admin-stat-card" style="pointer-events: none;" aria-busy="true">
                        <div class="admin-skeleton" style="width: 36px; height: 36px; border-radius: 6px;"></div>
                        <div class="admin-skeleton" style="width: 80px; height: 12px; margin-top: 12px;"></div>
                        <div class="admin-skeleton" style="width: 120px; height: 26px; margin-top: 8px;"></div>
                        <div class="admin-skeleton" style="width: 100px; height: 10px; margin-top: 12px;"></div>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

export { StatisticsWidget };
