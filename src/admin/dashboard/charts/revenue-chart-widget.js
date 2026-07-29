/**
 * MIRA JEWELLERS — REVENUE AREA CHART WIDGET
 * Sprint 6.5 — Charts directory component
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { AnalyticsService } from '../services/analytics-service.js';

class RevenueChartWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._timeframe = 'weekly';
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._chartData = AnalyticsService.getRevenueData(this._timeframe);
                this.transitionTo('live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 200);
    }

    renderLive() {
        this.container.innerHTML = `
            <section class="admin-panel admin-revenue-panel" aria-labelledby="revenue-heading">
                <div class="admin-panel__header">
                    <div>
                        <h2 id="revenue-heading" class="admin-panel__title">Revenue Overview</h2>
                        <p class="admin-panel__subtitle">Store sales indicators and timelines</p>
                    </div>
                    <div class="admin-panel__header-actions" role="toolbar" aria-label="Chart controls">
                        <div class="admin-timeframe-selector" style="margin-right: 12px;">
                            <button type="button" class="admin-time-btn ${this._timeframe === 'weekly' ? 'active' : ''}" data-tf="weekly">Weekly</button>
                            <button type="button" class="admin-time-btn ${this._timeframe === 'monthly' ? 'active' : ''}" data-tf="monthly">Monthly</button>
                            <button type="button" class="admin-time-btn ${this._timeframe === 'yearly' ? 'active' : ''}" data-tf="yearly">Yearly</button>
                        </div>
                        <button type="button" class="admin-btn admin-btn--mini admin-btn--outline admin-chart-export-btn" tabindex="0">Export</button>
                    </div>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-chart-wrapper" id="revenue-svg-chart-mount">
                        <!-- Custom SVG Area chart -->
                        ${this._generateChartSvg()}
                    </div>
                </div>
            </section>
        `;

        this._bindEvents();
    }

    _generateChartSvg() {
        const data = this._chartData;
        const width = 600;
        const height = 200;
        const pad = { top: 20, right: 20, bottom: 30, left: 50 };
        const chartW = width - pad.left - pad.right;
        const chartH = height - pad.top - pad.bottom;

        const maxVal = Math.max(...data.values) * 1.15 || 1000;
        
        // Map points
        const points = data.values.map((v, i) => {
            const x = pad.left + (i / (data.values.length - 1)) * chartW;
            const y = pad.top + chartH - (v / maxVal) * chartH;
            return { x, y, val: v, label: data.labels[i] };
        });

        const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
        const fillPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(pad.top + chartH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(pad.top + chartH).toFixed(1)} Z`;

        // Horizontal lines
        const horizontalLines = [0, 0.25, 0.5, 0.75, 1].map(r => {
            const y = pad.top + chartH * r;
            const val = maxVal - (maxVal * r);
            return `
                <g>
                    <line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="var(--admin-border-subtle)" stroke-dasharray="3 3"/>
                    <text x="${pad.left - 10}" y="${y + 4}" fill="var(--admin-text-tertiary)" font-size="9" text-anchor="end">$${Math.floor(val).toLocaleString()}</text>
                </g>
            `;
        }).join('');

        // X labels
        const xLabels = points.map(p => `
            <text x="${p.x}" y="${height - 8}" fill="var(--admin-text-secondary)" font-size="9" text-anchor="middle">${p.label}</text>
        `).join('');

        // Interactive Dots
        const dots = points.map(p => `
            <circle class="admin-chart-dot" cx="${p.x}" cy="${p.y}" r="4" fill="var(--admin-gold-primary)" stroke="var(--admin-bg-secondary)" stroke-width="2">
                <title>${p.label}: $${p.val.toLocaleString()}</title>
            </circle>
        `).join('');

        return `
            <svg viewBox="0 0 ${width} ${height}" width="100%" height="100%">
                <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="var(--admin-gold-primary)" stop-opacity="0.25"/>
                        <stop offset="100%" stop-color="var(--admin-gold-primary)" stop-opacity="0"/>
                    </linearGradient>
                </defs>
                ${horizontalLines}
                <path d="${fillPath}" fill="url(#areaGrad)"/>
                <path class="admin-chart-main-line" d="${linePath}" fill="none" stroke="var(--admin-gold-primary)" stroke-width="2"/>
                ${xLabels}
                ${dots}
            </svg>
        `;
    }

    _bindEvents() {
        // Timeframe selector
        const btns = this.container.querySelectorAll('.admin-time-btn');
        btns.forEach(btn => {
            this.addTrackedListener(btn, 'click', () => {
                const tf = btn.dataset.tf;
                if (tf && tf !== this._timeframe) {
                    this._timeframe = tf;
                    this.render();
                }
            });
        });

        // Export button
        const exportBtn = this.container.querySelector('.admin-chart-export-btn');
        if (exportBtn) {
            this.addTrackedListener(exportBtn, 'click', () => {
                alert('Exporting revenue history spreadsheet placeholder (Sprint 6.7 Target).');
            });
        }
    }
}

export { RevenueChartWidget };
