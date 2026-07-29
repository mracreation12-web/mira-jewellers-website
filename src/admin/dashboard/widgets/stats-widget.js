/**
 * MIRA JEWELLERS — STATISTICS WIDGET
 * Sprint 6.5 — Animated Stat Cards & Sparklines
 */

import { DashboardWidget } from '../dashboard-widget.js';
import { MockDataProvider } from '../mock-data-provider.js';

class StatsWidget extends DashboardWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._dataProvider = MockDataProvider.getInstance();
    }

    render() {
        super.render();
        const stats = this._dataProvider.getStatsSummary();

        // Render card layout
        this.container.innerHTML = `
            <div class="admin-stats-grid animate-fade-in-cards">
                ${stats.map(card => this._generateCardHtml(card)).join('')}
            </div>
        `;

        // Trigger number animations
        this._animateNumbers();
    }

    /**
     * Generate HTML structure for an individual statistics card.
     */
    _generateCardHtml(card) {
        const isUp = card.trend === 'up';
        const trendClass = isUp ? 'admin-stat-card__trend--up' : 'admin-stat-card__trend--down';
        const trendArrow = isUp 
            ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"></polyline></svg>'
            : '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>';

        // SVG Sparkline path
        const pathData = this._generateSparkline(card.sparkline, 100, 30);

        // Icon mapping
        const icons = {
            revenue: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
            orders: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
            products: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
            customers: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
            appointments: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
            inventory: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>',
            growth: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
            conversion: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8l4 4-4 4M8 12h8"></path></svg>'
        };

        const iconHtml = icons[card.id] || '';

        return `
            <div class="admin-stat-card" data-stat-id="${card.id}" title="${card.tooltip}">
                <div class="admin-stat-card__header">
                    <div class="admin-stat-card__icon admin-stat-card__icon--${card.id}">
                        ${iconHtml}
                    </div>
                    <div class="admin-stat-card__sparkline">
                        <svg width="100" height="30" viewBox="0 0 100 30" fill="none">
                            <path d="${pathData}" stroke="var(--admin-gold-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                </div>
                <div class="admin-stat-card__body">
                    <span class="admin-stat-card__label">${card.title}</span>
                    <span class="admin-stat-card__value" data-value="${card.value}">&mdash;</span>
                    <div class="admin-stat-card__footer">
                        <span class="admin-stat-card__trend ${trendClass}">
                            ${trendArrow} ${card.change}
                        </span>
                        <span class="admin-stat-card__period">this month</span>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Compute path coordinates for an SVG sparkline graph.
     */
    _generateSparkline(values, width, height) {
        if (!values || values.length < 2) return '';
        const min = Math.min(...values);
        const max = Math.max(...values);
        const range = max - min || 1;
        const xStep = width / (values.length - 1);

        return values.map((val, idx) => {
            const x = (idx * xStep).toFixed(1);
            const y = (height - ((val - min) / range) * (height - 4) - 2).toFixed(1);
            return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
        }).join(' ');
    }

    /**
     * Animate dashboard metrics rolling count from zero.
     */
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
            const duration = 800; // ms
            const interval = 20; // ms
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
}

export { StatsWidget };
