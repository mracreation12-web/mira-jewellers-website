/**
 * MIRA JEWELLERS — SHORTCUTS WIDGET
 * Sprint 6.5 — Pinned Shortcuts & Pinned Pages list
 */

import { BaseWidget } from './base-widget.js';
import { DashboardService } from '../services/dashboard-service.js';
import { RoleContext } from '../../rbac/role-context.js';

class ShortcutsWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._shortcuts = DashboardService.getShortcuts();
                this.transitionTo('live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 100);
    }

    renderLive() {
        const roleContext = RoleContext.getInstance();
        const authorizedShortcuts = this._shortcuts.filter(sc => 
            roleContext.hasPermission(sc.permission)
        );

        this.container.innerHTML = `
            <section class="admin-panel admin-pinned-shortcuts-panel" aria-labelledby="pinned-shortcuts-heading">
                <div class="admin-panel__header">
                    <h2 id="pinned-shortcuts-heading" class="admin-panel__title">Pinned Admin Pages</h2>
                    <p class="admin-panel__subtitle">Direct keyboard navigation shortcuts</p>
                </div>
                <div class="admin-panel__body">
                    <ul class="admin-pinned-shortcuts-list" role="menu">
                        ${authorizedShortcuts.map(sc => `
                            <li role="none">
                                <button type="button" class="admin-pinned-shortcut-item" role="menuitem" data-target="${sc.target}" tabindex="0">
                                    <span>${sc.label}</span>
                                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                        <line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </button>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </section>
        `;

        this._bindEvents();
    }

    _bindEvents() {
        const items = this.container.querySelectorAll('.admin-pinned-shortcut-item');
        items.forEach(item => {
            const page = item.dataset.target;
            this.addTrackedListener(item, 'click', () => {
                const sidebarLink = document.querySelector(`.admin-nav-link[data-page="${page}"]`);
                if (sidebarLink) {
                    sidebarLink.click();
                }
            });
        });
    }
}

export { ShortcutsWidget };
