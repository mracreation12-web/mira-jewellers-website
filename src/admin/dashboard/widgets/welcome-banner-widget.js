/**
 * MIRA JEWELLERS — WELCOME BANNER WIDGET
 * Sprint 6.5 — Reorganized Banner component
 */

import { BaseWidget } from './base-widget.js';
import { DashboardService } from '../services/dashboard-service.js';

class WelcomeBannerWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render(user) {
        super.render();
        this._user = user;

        // Simulate short API loading latency for high-fidelity states
        setTimeout(() => {
            try {
                this._data = DashboardService.getWelcomeData(this._user);
                this.transitionTo('live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 150);
    }

    renderLive() {
        const data = this._data;

        this.container.innerHTML = `
            <div class="admin-welcome-banner animate-fade-in" role="banner" tabindex="0">
                <div class="admin-welcome-banner__left">
                    <span class="admin-welcome-banner__date" aria-label="Current Date">${data.currentDate}</span>
                    <h1 class="admin-welcome-banner__title">
                        ${data.greeting}, <span class="admin-welcome-banner__name">${data.adminName}</span>
                    </h1>
                    <p class="admin-welcome-banner__quote">Managing <span class="text-gold font-medium">${data.storeName}</span></p>
                </div>
                <div class="admin-welcome-banner__right">
                    <div class="admin-welcome-status" aria-label="System operational status">
                        <span class="admin-welcome-status__dot"></span>
                        <div class="admin-welcome-status__text">
                            <span class="admin-welcome-status__label">GATEWAY</span>
                            <span class="admin-welcome-status__value">100% Online</span>
                        </div>
                    </div>
                    <button type="button" class="admin-btn admin-btn--primary admin-welcome-cta-btn" tabindex="0">
                        <span>Console Settings</span>
                    </button>
                </div>
            </div>
        `;

        const ctaBtn = this.container.querySelector('.admin-welcome-cta-btn');
        if (ctaBtn) {
            this.addTrackedListener(ctaBtn, 'click', () => {
                const settingsLink = document.querySelector('.admin-nav-link[data-page="settings"]');
                if (settingsLink) settingsLink.click();
            });
        }
    }
}

export { WelcomeBannerWidget };
