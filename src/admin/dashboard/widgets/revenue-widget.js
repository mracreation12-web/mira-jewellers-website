/**
 * MIRA JEWELLERS — REVENUE & PERFORMANCE CHARTS WIDGET
 * Sprint 6.5 — Luxury Interactive Charts (SVG-driven)
 */

import { DashboardWidget } from '../dashboard-widget.js';
import { MockDataProvider } from '../mock-data-provider.js';

class RevenueWidget extends DashboardWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._dataProvider = MockDataProvider.getInstance();
        this._activeTimeframe = 'weekly';
    }

    render() {
        super.render();
        this._renderContainerStructure();
        this._renderActiveChart();
        this._bindTimeframeEvents();
    }

    /**
     * Render the visual grid panels and header controls.
     */
    _renderContainerStructure() {
        this.container.innerHTML = `
            <div class="admin-revenue-grid">
                <!-- Main Chart Panel -->
                <section class="admin-panel admin-revenue-panel" aria-labelledby="revenue-heading">
                    <div class="admin-panel__header">
                        <div>
                            <h2 id="revenue-heading" class="admin-panel__title">Revenue Overview</h2>
                            <p class="admin-panel__subtitle">Financial trends and comparison analysis</p>
                        </div>
                        <div class="admin-timeframe-selector">
                            <button type="button" class="admin-time-btn" data-timeframe="daily">Daily</button>
                            <button type="button" class="admin-time-btn active" data-timeframe="weekly">Weekly</button>
                            <button type="button" class="admin-time-btn" data-timeframe="monthly">Monthly</button>
                            <button type="button" class="admin-time-btn" data-timeframe="yearly">Yearly</button>
                        </div>
                    </div>
                    <div class="admin-panel__body">
                        <div class="admin-revenue-summary-row">
                            <div class="admin-rev-summary-item">
                                <span class="admin-rev-summary-label">Total Revenue</span>
                                <div class="admin-rev-summary-val-wrap">
                                    <span class="admin-rev-summary-value" id="rev-total-val">&mdash;</span>
                                    <span class="admin-rev-summary-badge" id="rev-growth-val">&mdash;</span>
                                </div>
                                <span class="admin-rev-summary-subtext" id="rev-comparison-val">&mdash;</span>
                            </div>
                        </div>
                        <div class="admin-chart-wrapper" id="revenue-svg-chart-container">
                            <!-- SVG Chart Mount -->
                        </div>
                    </div>
                </section>

                <!-- Traffic & Performance Panel -->
                <section class="admin-panel admin-performance-panel" aria-labelledby="perf-heading">
                    <div class="admin-panel__header">
                        <div>
                            <h2 id="perf-heading" class="admin-panel__title">Performance & Traffic</h2>
                            <p class="admin-panel__subtitle">Session conversion funnel metrics</p>
                        </div>
                    </div>
                    <div class="admin-panel__body admin-performance-body">
                        <!-- Funnel metrics -->
                        <div class="admin-funnel-metric">
                            <div class="admin-funnel-info">
                                <span>Unique Visitors</span>
                                <span class="admin-funnel-value">12,450 <small class="text-green">+8.2%</small></span>
                            </div>
                            <div class="admin-funnel-bar"><div class="admin-funnel-fill" style="width: 100%"></div></div>
                        </div>
                        <div class="admin-funnel-metric">
                            <div class="admin-funnel-info">
                                <span>Product Views</span>
                                <span class="admin-funnel-value">8,120 <small class="text-green">+12.4%</small></span>
                            </div>
                            <div class="admin-funnel-bar"><div class="admin-funnel-fill" style="width: 65%"></div></div>
                        </div>
                        <div class="admin-funnel-metric">
                            <div class="admin-funnel-info">
                                <span>Add to Cart</span>
                                <span class="admin-funnel-value">1,480 <small class="text-green">+5.1%</small></span>
                            </div>
                            <div class="admin-funnel-bar"><div class="admin-funnel-fill" style="width: 18%"></div></div>
                        </div>
                        <div class="admin-funnel-metric">
                            <div class="admin-funnel-info">
                                <span>Checkouts Initiated</span>
                                <span class="admin-funnel-value">520 <small class="text-red">-2.1%</small></span>
                            </div>
                            <div class="admin-funnel-bar"><div class="admin-funnel-fill" style="width: 6.2%"></div></div>
                        </div>
                        <div class="admin-funnel-metric">
                            <div class="admin-funnel-info">
                                <span>Completed Sales</span>
                                <span class="admin-funnel-value">312 <small class="text-green">+8.4%</small></span>
                            </div>
                            <div class="admin-funnel-bar"><div class="admin-funnel-fill" style="width: 3.8%"></div></div>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    /**
     * Bind click listeners to daily/weekly/monthly/yearly timeframe controls.
     */
    _bindTimeframeEvents() {
        const buttons = this.container.querySelectorAll('.admin-time-btn');
        buttons.forEach(btn => {
            this.addTrackedListener(btn, 'click', (e) => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const tf = btn.dataset.timeframe;
                if (tf && tf !== this._activeTimeframe) {
                    this._activeTimeframe = tf;
                    this._renderActiveChart();
                }
            });
        });
    }

    /**
     * Load mock chart coordinates and render the SVG lines.
     */
    _renderActiveChart() {
        const data = this._dataProvider.getRevenueChartData(this._activeTimeframe);
        
        // Update summary values
        const totalEl = this.container.querySelector('#rev-total-val');
        const growthEl = this.container.querySelector('#rev-growth-val');
        const compEl = this.container.querySelector('#rev-comparison-val');

        if (totalEl) totalEl.textContent = data.total;
        if (growthEl) {
            growthEl.textContent = data.growth;
            growthEl.className = `admin-rev-summary-badge ${data.growth.startsWith('+') ? 'up' : 'down'}`;
        }
        if (compEl) compEl.textContent = `${data.comparison} (${data.previous[data.previous.length - 1].toLocaleString()})`;

        const chartContainer = this.container.querySelector('#revenue-svg-chart-container');
        if (!chartContainer) return;

        // Render SVG structure
        const svgWidth = 600;
        const svgHeight = 220;
        const padding = { top: 20, right: 30, bottom: 30, left: 50 };
        const graphWidth = svgWidth - padding.left - padding.right;
        const graphHeight = svgHeight - padding.top - padding.bottom;

        const maxVal = Math.max(...data.values, ...data.previous) * 1.15;
        const minVal = 0;

        // Map values to coordinates
        const points = data.values.map((val, idx) => {
            const x = padding.left + (idx / (data.values.length - 1)) * graphWidth;
            const y = padding.top + graphHeight - ((val - minVal) / (maxVal - minVal)) * graphHeight;
            return { x, y, val };
        });

        const prevPoints = data.previous.map((val, idx) => {
            const x = padding.left + (idx / (data.previous.length - 1)) * graphWidth;
            const y = padding.top + graphHeight - ((val - minVal) / (maxVal - minVal)) * graphHeight;
            return { x, y, val };
        });

        // Path generator helper
        const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
        const prevLinePath = prevPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
        
        // Gradient fill path
        const fillPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padding.top + graphHeight).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padding.top + graphHeight).toFixed(1)} Z`;

        // Horizontal Gridlines
        const gridlines = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
            const y = padding.top + graphHeight * ratio;
            const val = maxVal - (maxVal * ratio);
            return `
                <g class="admin-chart-gridline">
                    <line x1="${padding.left}" y1="${y}" x2="${svgWidth - padding.right}" y2="${y}" stroke="var(--admin-border-subtle)" stroke-dasharray="4 4" />
                    <text x="${padding.left - 10}" y="${y + 4}" fill="var(--admin-text-tertiary)" font-size="9" text-anchor="end">$${Math.floor(val).toLocaleString()}</text>
                </g>
            `;
        }).join('');

        // X Labels
        const xLabels = data.labels.map((lbl, idx) => {
            const x = padding.left + (idx / (data.labels.length - 1)) * graphWidth;
            return `<text x="${x}" y="${svgHeight - 10}" fill="var(--admin-text-secondary)" font-size="9" text-anchor="middle">${lbl}</text>`;
        }).join('');

        // Interactive hover nodes
        const activeHoverDots = points.map((p, idx) => {
            return `
                <circle class="admin-chart-dot" cx="${p.x}" cy="${p.y}" r="4" fill="var(--admin-gold-primary)" stroke="var(--admin-bg-secondary)" stroke-width="2" style="cursor: pointer;">
                    <title>${data.labels[idx]}: $${p.val.toLocaleString()}</title>
                </circle>
            `;
        }).join('');

        chartContainer.innerHTML = `
            <svg viewBox="0 0 ${svgWidth} ${svgHeight}" class="admin-revenue-svg" width="100%" height="100%">
                <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="var(--admin-gold-primary)" stop-opacity="0.25"/>
                        <stop offset="100%" stop-color="var(--admin-gold-primary)" stop-opacity="0.0"/>
                    </linearGradient>
                </defs>
                
                <!-- Gridlines -->
                ${gridlines}
                
                <!-- Comparison Period Line (Previous) -->
                <path d="${prevLinePath}" fill="none" stroke="var(--admin-text-disabled)" stroke-width="1.5" stroke-dasharray="3 3" />
                
                <!-- Current Period Gradient Fill -->
                <path d="${fillPath}" fill="url(#chartGrad)" />
                
                <!-- Current Period Solid Line -->
                <path class="admin-chart-main-line" d="${linePath}" fill="none" stroke="var(--admin-gold-primary)" stroke-width="2.5" />
                
                <!-- X Labels -->
                ${xLabels}
                
                <!-- Active Interactive Nodes -->
                ${activeHoverDots}
            </svg>
        `;
    }
}

export { RevenueWidget };
