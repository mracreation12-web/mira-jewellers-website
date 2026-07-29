/**
 * MIRA JEWELLERS — DASHBOARD WIDGET BASE CLASS
 * Sprint 6.5 — Reusable Component Base Class
 *
 * Implements standard UI states: loading, empty, error, and live.
 * Ensures accessibility features (WCAG AA) such as high contrast,
 * aria descriptors, focus management, and skeleton animations.
 */

class BaseWidget {
    /**
     * @param {HTMLElement} container — DOM mount element
     * @param {Object} [config={}] — Custom configuration options
     */
    constructor(container, config = {}) {
        if (this.constructor === BaseWidget) {
            throw new Error('BaseWidget is an abstract base class and cannot be instantiated directly.');
        }

        if (!container || !(container instanceof HTMLElement)) {
            throw new Error(`Invalid mount target: ${container}`);
        }

        this.container = container;
        this.config = config;

        /** Widget display states: 'loading' | 'empty' | 'error' | 'live' */
        this.state = 'loading';
        
        /** Array of tracked DOM listeners for automated garbage collection */
        this._listeners = [];

        // Focus and accessibility defaults
        this.container.setAttribute('role', config.role || 'region');
        if (config.ariaLabel) {
            this.container.setAttribute('aria-label', config.ariaLabel);
        }
    }

    /**
     * Mount and initialize the component.
     */
    render() {
        this.transitionTo('loading');
    }

    /**
     * Re-render element contents.
     */
    update() {
        if (this.state === 'loading') {
            this.renderLoading();
        } else if (this.state === 'empty') {
            this.renderEmpty();
        } else if (this.state === 'error') {
            this.renderError();
        } else {
            this.renderLive();
        }
    }

    /**
     * Transition UI to a new state and trigger update.
     * @param {'loading'|'empty'|'error'|'live'} nextState
     */
    transitionTo(nextState) {
        this.state = nextState;
        this.update();
    }

    // ─── STATE RENDER METHODS (Overridden by Subclasses) ──────────

    renderLoading() {
        this.container.innerHTML = `
            <div class="admin-skeleton-widget" aria-busy="true" aria-label="Loading content...">
                <div class="admin-skeleton admin-skeleton--title"></div>
                <div class="admin-skeleton admin-skeleton--text"></div>
                <div class="admin-skeleton admin-skeleton--graph"></div>
            </div>
        `;
    }

    renderEmpty() {
        this.container.innerHTML = `
            <div class="admin-empty-state" tabindex="0">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <h3 class="admin-empty-state__title">No data available</h3>
                <p class="admin-empty-state__desc">There is currently no information to display here.</p>
            </div>
        `;
    }

    renderError() {
        this.container.innerHTML = `
            <div class="admin-error-state" tabindex="0" role="alert">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#E74C3C" stroke-width="2" aria-hidden="true">
                    <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <h3 class="admin-error-state__title">Failed to load content</h3>
                <p class="admin-error-state__desc">An error occurred while fetching information. Please try again.</p>
                <button type="button" class="admin-btn admin-btn--mini admin-retry-btn">Retry Load</button>
            </div>
        `;

        const retryBtn = this.container.querySelector('.admin-retry-btn');
        if (retryBtn) {
            this.addTrackedListener(retryBtn, 'click', () => this.render());
        }
    }

    renderLive() {
        // Implemented by child class
    }

    // ─── EVENT AND GARBAGE COLLECTION ─────────────────────────────

    /**
     * Clear all elements and listeners safely (prevent memory leak).
     */
    destroy() {
        this._listeners.forEach(({ target, type, listener }) => {
            try {
                target.removeEventListener(type, listener);
            } catch (_) {}
        });
        this._listeners = [];
        this.container.innerHTML = '';
    }

    /**
     * Track an event listener for cleanup.
     * Includes keyboard support mapping for accessibility.
     */
    addTrackedListener(target, type, listener) {
        if (!target) return;
        target.addEventListener(type, listener);
        this._listeners.push({ target, type, listener });

        // Auto-map Enter/Space for keyboard accessibility on click targets
        if (type === 'click' && target.getAttribute('tabindex') !== '-1') {
            const keyListener = (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    listener(e);
                }
            };
            target.addEventListener('keydown', keyListener);
            this._listeners.push({ target, type: 'keydown', listener: keyListener });
        }
    }
}

export { BaseWidget };
