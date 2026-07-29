/**
 * MIRA JEWELLERS — NAVIGATION ACCESSIBILITY LAYER
 * Manages WCAG 2.1 AA keyboard support, focus trap, and ARIA updates.
 */

export class NavigationAccessibility {
    static instances = new WeakMap();

    static init(root, domLayer, eventsLayer) {
        if (!root || !domLayer || !eventsLayer) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationAccessibility(root, domLayer, eventsLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, domLayer, eventsLayer) {
        this.root = root;
        this.dom = domLayer;
        this.eventsLayer = eventsLayer;
        this.boundHandlers = {};
        
        this._setupKeyboardDetection();
        this._setupKeydownHandlers();
    }

    _setupKeyboardDetection() {
        this.boundHandlers.onKeyDown = (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('using-keyboard');
            }
        };

        this.boundHandlers.onMouseDown = () => {
            document.body.classList.remove('using-keyboard');
        };

        document.body.addEventListener('keydown', this.boundHandlers.onKeyDown);
        document.body.addEventListener('mousedown', this.boundHandlers.onMouseDown);
    }

    _setupKeydownHandlers() {
        this.boundHandlers.onDocKeydown = (e) => {
            if (e.key === 'Escape') {
                this.eventsLayer.emit('navigation:escapePressed');
            }
        };
        document.addEventListener('keydown', this.boundHandlers.onDocKeydown);
    }

    trapFocus(element) {
        this.releaseFocus(element);

        const focusableEls = element.querySelectorAll('a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input[type="text"]:not([disabled]), input[type="radio"]:not([disabled]), input[type="checkbox"]:not([disabled]), select:not([disabled])');
        if (focusableEls.length === 0) return;

        const firstFocusableEl = focusableEls[0];
        const lastFocusableEl = focusableEls[focusableEls.length - 1];

        this.boundHandlers.focusTrap = (e) => {
            if (e.key !== 'Tab') return;

            if (e.shiftKey) {
                if (document.activeElement === firstFocusableEl) {
                    lastFocusableEl.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusableEl) {
                    firstFocusableEl.focus();
                    e.preventDefault();
                }
            }
        };

        element.addEventListener('keydown', this.boundHandlers.focusTrap);
    }

    releaseFocus(element) {
        if (element && this.boundHandlers.focusTrap) {
            element.removeEventListener('keydown', this.boundHandlers.focusTrap);
        }
    }

    destroy() {
        document.body.removeEventListener('keydown', this.boundHandlers.onKeyDown);
        document.body.removeEventListener('mousedown', this.boundHandlers.onMouseDown);
        document.removeEventListener('keydown', this.boundHandlers.onDocKeydown);
        NavigationAccessibility.instances.delete(this.root);
    }
}
