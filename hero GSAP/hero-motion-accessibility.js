/**
 * MIRA JEWELLERS — HERO MOTION ACCESSIBILITY LAYER
 * Phase 04 — Production Foundation (v1.1 Patch)
 *
 * Single source of truth for motion accessibility vectors.
 * Observers focus, keyboard navigation, and reduced-motion intents.
 * NO animations, NO state mutation, NO CSS manipulation.
 */

export class HeroMotionAccessibility {
    static instances = new WeakMap();

    // Development-only logging helper
    static _isDev() {
        return typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
    }

    static _log(...args) {
        if (HeroMotionAccessibility._isDev()) console.log('HeroMotionAccessibility:', ...args);
    }

    static _warn(...args) {
        if (HeroMotionAccessibility._isDev()) console.warn('HeroMotionAccessibility:', ...args);
    }

    /**
     * Factory pattern to ensure single instantiation per root node.
     * @param {HTMLElement} root - The .site-hero container.
     * @param {HeroMotionDOM} domLayer - The validated DOM layer instance.
     * @param {HeroMotionEvents} eventsLayer - The initialized Event Bus instance.
     */
    static init(root, domLayer, eventsLayer) {
        if (!root || !domLayer || !eventsLayer) {
            HeroMotionAccessibility._warn('Root element, DOM Layer, or Events Layer missing.');
            return null;
        }

        if (this.instances.has(root)) {
            return this.instances.get(root);
        }

        const instance = new HeroMotionAccessibility(root, domLayer, eventsLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, domLayer, eventsLayer) {
        this.root = root;
        this.domLayer = domLayer;
        this.eventsLayer = eventsLayer;

        /**
         * Screen reader placeholder documentation:
         * screenReaderMode is reserved for future integration with:
         * - ARIA Live Regions, NVDA, JAWS, VoiceOver, Narrator, TalkBack
         * - Future Browser Accessibility APIs
         * 
         * Note: This layer currently does NOT detect screen readers.
         * Detection may be implemented in future versions without changing the public API.
         */
        this.a11yState = Object.freeze({
            reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            keyboardNavigation: false,
            focusVisible: false,
            screenReaderMode: false,
            activeFocusNode: null
        });

        this.boundHandlers = {};
        this._observeAccessibility();
    }

    // -------------------------------------------------------------------------
    // 1. OBSERVATIONAL BINDINGS
    // -------------------------------------------------------------------------

    _observeAccessibility() {
        // Keyboard intent detection: Tracks 'Tab' key navigation.
        this.boundHandlers.onKeyDown = (e) => {
            if (e.key === 'Tab' && !this.a11yState.keyboardNavigation) {
                this._updateState({ keyboardNavigation: true });
            }
        };

        // Pointer intent detection: Unified pointer tracking for mouse, touch, pen.
        // Disables keyboard mode when pointer interaction is detected.
        this.boundHandlers.onPointerDown = () => {
            if (this.a11yState.keyboardNavigation) {
                this._updateState({ keyboardNavigation: false });
            }
        };

        // Focus lifecycle: Tracks active element specifically within the Hero root.
        this.boundHandlers.onFocusIn = (e) => {
            if (this.root.contains(e.target)) {
                this._updateState({
                    focusVisible: true,
                    activeFocusNode: e.target
                });
            }
        };

        // Focus transition improvement: Evaluates if focus moved inside, outside, or left the document entirely.
        this.boundHandlers.onFocusOut = (e) => {
            if (!this.root.contains(e.target)) return;

            const related = e.relatedTarget;

            // Focus remains inside the Hero
            if (related && this.root.contains(related)) {
                return;
            }

            // Focus moved outside the Hero or completely left the document
            this._updateState({
                focusVisible: false,
                activeFocusNode: null
            });
        };

        // Reduced motion synchronization: Updates internal state via Event Bus without raw DOM queries.
        this.boundHandlers.onMotionPreference = (payload) => {
            this._updateState({ reducedMotion: payload.metadata.reduced });
        };

        // Bind global listeners
        // ENHANCEMENT 03: Removed passive: true from keyboard listener
        window.addEventListener('keydown', this.boundHandlers.onKeyDown, { capture: true });

        // ENHANCEMENT 01: Unified Pointer Input replacing mousedown/touchstart
        window.addEventListener('pointerdown', this.boundHandlers.onPointerDown, { capture: true, passive: true });

        // Bind localized focus listeners using capture phase for delegation
        this.root.addEventListener('focusin', this.boundHandlers.onFocusIn, true);
        this.root.addEventListener('focusout', this.boundHandlers.onFocusOut, true);

        // Subscribe to Event Bus for OS-level preference toggles
        this.eventsLayer.subscribe('hero:motionPreferenceChanged', this.boundHandlers.onMotionPreference);
    }

    // -------------------------------------------------------------------------
    // 2. STATE NORMALIZATION & DISPATCH
    // -------------------------------------------------------------------------

    /**
     * Accessibility state updates: Ensures deep immutability and broadcasts state changes.
     */
    _updateState(updates) {
        const hasChanged = Object.keys(updates).some(key => this.a11yState[key] !== updates[key]);

        // Early return for production polish
        if (!hasChanged) return;

        // Ensure state remains immutable
        this.a11yState = Object.freeze({ ...this.a11yState, ...updates });

        // Dispatch normalized accessibility change via the central Event Bus
        this.eventsLayer.emit('a11y:stateChanged', this.getAccessibilityState());
    }

    // -------------------------------------------------------------------------
    // 3. PUBLIC API
    // -------------------------------------------------------------------------

    getAccessibilityState() {
        // Immutable due to Object.freeze during initial creation and updates
        return this.a11yState;
    }

    isReducedMotion() {
        return this.a11yState.reducedMotion;
    }

    isKeyboardNavigation() {
        return this.a11yState.keyboardNavigation;
    }

    isScreenReaderMode() {
        return this.a11yState.screenReaderMode;
    }

    isFocusVisible() {
        return this.a11yState.focusVisible;
    }

    refresh() {
        // Recalculate immediate browser state if necessary
        this._updateState({
            reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        });
    }

    // -------------------------------------------------------------------------
    // 4. CLEANUP
    // -------------------------------------------------------------------------

    /**
     * Cleanup strategy: Systematically remove all capture phase listeners and event bus subscriptions.
     */
    destroy() {
        window.removeEventListener('keydown', this.boundHandlers.onKeyDown, { capture: true });
        window.removeEventListener('pointerdown', this.boundHandlers.onPointerDown, { capture: true });

        this.root.removeEventListener('focusin', this.boundHandlers.onFocusIn, true);
        this.root.removeEventListener('focusout', this.boundHandlers.onFocusOut, true);

        this.eventsLayer.unsubscribe('hero:motionPreferenceChanged', this.boundHandlers.onMotionPreference);

        HeroMotionAccessibility.instances.delete(this.root);
        HeroMotionAccessibility._log('Destroyed successfully.');
    }
}
