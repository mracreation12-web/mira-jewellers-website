/**
 * MIRA JEWELLERS — DASHBOARD WIDGET BASE CLASS
 * Sprint 6.5 — Reusable Widget Architecture
 *
 * All dashboard widgets inherit from this class.
 * Enforces unified lifecycle hooks (render, update, destroy)
 * and holds standard properties.
 */

class DashboardWidget {
    /**
     * @param {HTMLElement} container — The DOM element this widget mounts into
     * @param {Object} [config={}] — Custom configuration options
     */
    constructor(container, config = {}) {
        if (this.constructor === DashboardWidget) {
            throw new Error('DashboardWidget is an abstract base class and cannot be instantiated directly.');
        }

        if (!container || !(container instanceof HTMLElement)) {
            throw new Error(`Invalid widget mount target: ${container}`);
        }

        this.container = container;
        this.config = config;

        /** @type {boolean} Flag tracking if widget is currently mounted and active */
        this.active = false;

        /** Cache of event listeners bound to elements inside this widget */
        this._listeners = [];
    }

    /**
     * Mount and render the widget's HTML structure.
     * Overridden by subclasses.
     * @returns {Promise<void>|void}
     */
    render() {
        this.active = true;
    }

    /**
     * Re-render or update widget elements with new data.
     * Overridden by subclasses.
     * @param {Object} [data]
     */
    update(data) {
        if (!this.active) return;
    }

    /**
     * Clean up all event listeners, active timers, and clear container DOM.
     * Safe to call multiple times (idempotent).
     */
    destroy() {
        this.active = false;

        // Unbind registered DOM listeners
        this._listeners.forEach(({ target, type, listener }) => {
            try {
                target.removeEventListener(type, listener);
            } catch (_) {}
        });
        this._listeners = [];

        // Clear DOM structure
        this.container.innerHTML = '';
    }

    /**
     * Helper to bind event listeners and track them for automated cleanup.
     * @param {HTMLElement} target
     * @param {string} type
     * @param {Function} listener
     */
    addTrackedListener(target, type, listener) {
        if (!target) return;
        target.addEventListener(type, listener);
        this._listeners.push({ target, type, listener });
    }
}

export { DashboardWidget };
