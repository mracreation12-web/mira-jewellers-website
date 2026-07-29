/**
 * MIRA JEWELLERS — WELCOME BANNER WIDGET
 * Sprint 6.5 — Luxury Dashboard Welcome Banner
 */

import { DashboardWidget } from '../dashboard-widget.js';
import { MockDataProvider } from '../mock-data-provider.js';

class WelcomeWidget extends DashboardWidget {
    constructor(container, config = {}) {
        super(container, config);
        this._dataProvider = MockDataProvider.getInstance();
    }

    render(user) {
        super.render();
        const data = this._dataProvider.getWelcomeData(user);

        this.container.innerHTML = `
            <div class="admin-welcome-banner animate-fade-in">
                <div class="admin-welcome-banner__left">
                    <span class="admin-welcome-banner__date">${data.date}</span>
                    <h1 class="admin-welcome-banner__title">
                        ${data.greeting}, <span class="admin-welcome-banner__name">${data.adminName}</span>
                    </h1>
                    <p class="admin-welcome-banner__quote">&ldquo;${data.motivationalMessage}&rdquo;</p>
                </div>
                <div class="admin-welcome-banner__right">
                    <div class="admin-welcome-status">
                        <span class="admin-welcome-status__dot"></span>
                        <div class="admin-welcome-status__text">
                            <span class="admin-welcome-status__label">SYSTEM STATUS</span>
                            <span class="admin-welcome-status__value">${data.systemStatus}</span>
                        </div>
                    </div>
                    <div class="admin-welcome-badge">
                        <span class="admin-welcome-badge__role">${data.roleLabel}</span>
                    </div>
                </div>
            </div>
        `;
    }
}

export { WelcomeWidget };
