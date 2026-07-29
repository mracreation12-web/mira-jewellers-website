/**
 * MIRA JEWELLERS — QUICK ACTIONS SHORTCUTS WIDGET
 * Sprint 6.5 — Role-Aware Quick CTAs
 */

import { BaseWidget } from '../widgets/base-widget.js';
import { RoleContext } from '../../rbac/role-context.js';

class QuickActionsWidget extends BaseWidget {
    constructor(container, config = {}) {
        super(container, config);
    }

    render() {
        super.render();
        setTimeout(() => {
            try {
                this._roleContext = RoleContext.getInstance();
                this.transitionTo('live');
            } catch (_) {
                this.transitionTo('error');
            }
        }, 100);
    }

    renderLive() {
        const rc = this._roleContext;

        this.container.innerHTML = `
            <section class="admin-panel admin-quick-actions-panel" aria-labelledby="quick-actions-heading">
                <div class="admin-panel__header">
                    <h2 id="quick-actions-heading" class="admin-panel__title">Console Quick Operations</h2>
                    <p class="admin-panel__subtitle">Common tasks and shortcuts</p>
                </div>
                <div class="admin-panel__body">
                    <div class="admin-quick-actions-grid" role="menubar">
                        ${rc.hasPermission('products.create') ? `
                            <button type="button" class="admin-quick-action" role="menuitem" data-action="products" aria-label="Add Product">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                <span>Add Product</span>
                            </button>
                        ` : ''}
                        
                        ${rc.hasPermission('media.upload') ? `
                            <button type="button" class="admin-quick-action" role="menuitem" data-action="media" aria-label="Upload Media">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                <span>Upload Media</span>
                            </button>
                        ` : ''}

                        ${rc.hasPermission('collections.edit') ? `
                            <button type="button" class="admin-quick-action" role="menuitem" data-action="collections" aria-label="Create Collection">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                                <span>New Collection</span>
                            </button>
                        ` : ''}

                        ${rc.hasPermission('appointments.manage') ? `
                            <button type="button" class="admin-quick-action" role="menuitem" data-action="appointments" aria-label="Manage Appointments">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                <span>Appointments</span>
                            </button>
                        ` : ''}

                        ${rc.hasPermission('analytics.view') ? `
                            <button type="button" class="admin-quick-action" role="menuitem" data-action="analytics" aria-label="View Analytics">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                                <span>Storefront Insights</span>
                            </button>
                        ` : ''}

                        ${rc.hasPermission('settings.view') ? `
                            <button type="button" class="admin-quick-action" role="menuitem" data-action="settings" aria-label="System Settings">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                <span>Settings</span>
                            </button>
                        ` : ''}
                    </div>
                </div>
            </section>
        `;

        this._bindEvents();
    }

    _bindEvents() {
        const btns = this.container.querySelectorAll('.admin-quick-action');
        btns.forEach(btn => {
            const act = btn.dataset.action;
            this.addTrackedListener(btn, 'click', () => {
                const sidebarLink = document.querySelector(`.admin-nav-link[data-page="${act}"]`);
                if (sidebarLink) {
                    sidebarLink.click();
                }
            });
        });
    }
}

export { QuickActionsWidget };
