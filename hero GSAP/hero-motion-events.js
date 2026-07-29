/**
 * MIRA JEWELLERS — HERO MOTION EVENTS LAYER
 * Phase 03 — Production Foundation (v1.1 Patch)
 *
 * Exclusively handles motion event orchestration.
 * NO animations, NO state mutation, NO DOM querying.
 * Exposes a normalized Event Bus for all animation layers.
 */

export class HeroMotionEvents {
    static instances = new WeakMap();

    // Development-only logging helper
    static _isDev() {
        return typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
    }

    static _log(...args) {
        if (HeroMotionEvents._isDev()) console.log('HeroMotionEvents:', ...args);
    }

    static _warn(...args) {
        if (HeroMotionEvents._isDev()) console.warn('HeroMotionEvents:', ...args);
    }

    static _error(...args) {
        if (HeroMotionEvents._isDev()) console.error('HeroMotionEvents:', ...args);
    }

    /**
     * Factory pattern to ensure single instantiation per root node.
     * @param {HTMLElement} root - The .site-hero container.
     * @param {HeroMotionDOM} domLayer - The validated DOM layer instance.
     */
    static init(root, domLayer) {
        if (!root || !domLayer) {
            HeroMotionEvents._warn('Root element or DOM Layer missing.');
            return null;
        }

        if (this.instances.has(root)) {
            return this.instances.get(root);
        }

        const instance = new HeroMotionEvents(root, domLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, domLayer) {
        this.root = root;
        this.domLayer = domLayer;

        // Internal Event Bus State
        this.listeners = new Map();
        this.isPaused = false;
        this.boundHandlers = {};

        this._bindSources();
    }

    // -------------------------------------------------------------------------
    // 0. UTILITIES
    // -------------------------------------------------------------------------

    _debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    // -------------------------------------------------------------------------
    // 1. EVENT BUS (CORE)
    // -------------------------------------------------------------------------

    subscribe(eventName, callback) {
        if (!this.listeners.has(eventName)) {
            this.listeners.set(eventName, new Set());
        }
        this.listeners.get(eventName).add(callback);
    }

    unsubscribe(eventName, callback) {
        if (this.listeners.has(eventName)) {
            this.listeners.get(eventName).delete(callback);
            if (this.listeners.get(eventName).size === 0) {
                this.listeners.delete(eventName);
            }
        }
    }

    once(eventName, callback) {
        const wrapper = (payload) => {
            callback(payload);
            this.unsubscribe(eventName, wrapper);
        };
        this.subscribe(eventName, wrapper);
    }

    emit(eventName, customMetadata = {}) {
        if (this.isPaused) return;

        const payload = this._normalizePayload(eventName, customMetadata);

        if (this.listeners.has(eventName)) {
            // Use Array.from to prevent issues if a listener unsubscribes during execution
            Array.from(this.listeners.get(eventName)).forEach(callback => {
                try {
                    callback(payload);
                } catch (error) {
                    HeroMotionEvents._error(`Error in listener for ${eventName}`, error);
                }
            });
        }
    }

    clear() {
        this.listeners.clear();
    }

    pause() {
        this.isPaused = true;
    }

    resume() {
        this.isPaused = false;
    }

    // -------------------------------------------------------------------------
    // 2. PAYLOAD NORMALIZATION
    // -------------------------------------------------------------------------

    _normalizePayload(eventName, customMetadata = {}) {
        return Object.freeze({
            event: eventName,
            timestamp: Date.now(),
            source: 'HeroMotionEvents',
            target: this.root,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight,
                devicePixelRatio: window.devicePixelRatio
            },
            motionPreference: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'standard',
            visibility: document.visibilityState,
            metadata: customMetadata
        });
    }

    // -------------------------------------------------------------------------
    // 3. SOURCE BINDING & ORCHESTRATION
    // -------------------------------------------------------------------------

    _bindSources() {
        // 3.1 HeroController Events (Custom DOM Events)
        this.boundHandlers.onHeroReady = (e) => this.emit('hero:ready', e.detail);
        this.boundHandlers.onMediaReady = (e) => this.emit('hero:mediaReady', e.detail);
        this.boundHandlers.onHeroEnter = (e) => this.emit('hero:enter', e.detail);
        this.boundHandlers.onHeroExit = (e) => this.emit('hero:exit', e.detail);

        // ENHANCEMENT 01: Resize Debounce (150ms)
        this.boundHandlers.onHeroResize = this._debounce((e) => {
            this.emit('hero:resize', e.detail);
        }, 150);

        this.root.addEventListener('hero:ready', this.boundHandlers.onHeroReady);
        this.root.addEventListener('hero:mediaReady', this.boundHandlers.onMediaReady);
        this.root.addEventListener('hero:enter', this.boundHandlers.onHeroEnter);
        this.root.addEventListener('hero:exit', this.boundHandlers.onHeroExit);
        this.root.addEventListener('hero:resize', this.boundHandlers.onHeroResize);

        // ENHANCEMENT 02: Motion Preference Change Listener
        this.mediaQueryReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.boundHandlers.onMotionPrefChange = (e) => {
            this.emit('hero:motionPreferenceChanged', { reduced: e.matches });
        };
        // Use addEventListener for modern MediaQueryList support (with fallback)
        if (this.mediaQueryReducedMotion.addEventListener) {
            this.mediaQueryReducedMotion.addEventListener('change', this.boundHandlers.onMotionPrefChange);
        } else if (this.mediaQueryReducedMotion.addListener) {
            this.mediaQueryReducedMotion.addListener(this.boundHandlers.onMotionPrefChange);
        }

        // 3.2 Global Window/Document Events
        this.boundHandlers.onVisibilityChange = () => this.emit('hero:visibilityChange', { state: document.visibilityState });
        document.addEventListener('visibilitychange', this.boundHandlers.onVisibilityChange);

        this.boundHandlers.onBeforeUnload = () => this.emit('hero:destroy');
        window.addEventListener('beforeunload', this.boundHandlers.onBeforeUnload, { passive: true });

        // ENHANCEMENT 03: Orientation Change
        this.boundHandlers.onOrientationChange = () => {
            const orientation = window.screen?.orientation?.type || (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait');
            const angle = window.screen?.orientation?.angle || window.orientation || 0;
            this.emit('hero:orientationChange', { orientation, angle });
        };
        window.addEventListener('orientationchange', this.boundHandlers.onOrientationChange, { passive: true });

        // ENHANCEMENT 04: Focus & Blur
        this.boundHandlers.onWindowFocus = () => this.emit('hero:windowFocus');
        this.boundHandlers.onWindowBlur = () => this.emit('hero:windowBlur');
        window.addEventListener('focus', this.boundHandlers.onWindowFocus, { passive: true });
        window.addEventListener('blur', this.boundHandlers.onWindowBlur, { passive: true });

        // 3.3 Media Events (Using DOM Layer references)
        const mediaGroup = this.domLayer.getMedia();
        if (mediaGroup && mediaGroup.video) {
            this.boundHandlers.onVideoPlay = () => this.emit('media:play');
            this.boundHandlers.onVideoPause = () => this.emit('media:pause');
            this.boundHandlers.onVideoEnded = () => this.emit('media:ended');

            mediaGroup.video.addEventListener('play', this.boundHandlers.onVideoPlay);
            mediaGroup.video.addEventListener('pause', this.boundHandlers.onVideoPause);
            mediaGroup.video.addEventListener('ended', this.boundHandlers.onVideoEnded);
        }

        // 3.4 Interaction Events (Using DOM Layer references)
        const contentGroup = this.domLayer.getContent();
        if (contentGroup && contentGroup.wrapper) {
            this.boundHandlers.onPointerEnter = () => this.emit('interaction:enter');
            this.boundHandlers.onPointerLeave = () => this.emit('interaction:leave');

            contentGroup.wrapper.addEventListener('pointerenter', this.boundHandlers.onPointerEnter, { passive: true });
            contentGroup.wrapper.addEventListener('pointerleave', this.boundHandlers.onPointerLeave, { passive: true });
        }
    }

    // -------------------------------------------------------------------------
    // 4. PUBLIC API & CLEANUP
    // -------------------------------------------------------------------------

    /**
     * Refreshes internal bindings if the DOM structure changes.
     */
    refresh() {
        this.emit('hero:refresh');
    }

    /**
     * Unbinds all listeners and clears the event bus.
     */
    destroy() {
        this.clear();

        // Remove Custom Hero Listeners
        this.root.removeEventListener('hero:ready', this.boundHandlers.onHeroReady);
        this.root.removeEventListener('hero:mediaReady', this.boundHandlers.onMediaReady);
        this.root.removeEventListener('hero:enter', this.boundHandlers.onHeroEnter);
        this.root.removeEventListener('hero:exit', this.boundHandlers.onHeroExit);
        this.root.removeEventListener('hero:resize', this.boundHandlers.onHeroResize);

        // Remove Motion Pref Listener
        if (this.mediaQueryReducedMotion) {
            if (this.mediaQueryReducedMotion.removeEventListener) {
                this.mediaQueryReducedMotion.removeEventListener('change', this.boundHandlers.onMotionPrefChange);
            } else if (this.mediaQueryReducedMotion.removeListener) {
                this.mediaQueryReducedMotion.removeListener(this.boundHandlers.onMotionPrefChange);
            }
        }

        // Remove Global Listeners
        document.removeEventListener('visibilitychange', this.boundHandlers.onVisibilityChange);
        window.removeEventListener('beforeunload', this.boundHandlers.onBeforeUnload);
        window.removeEventListener('orientationchange', this.boundHandlers.onOrientationChange);
        window.removeEventListener('focus', this.boundHandlers.onWindowFocus);
        window.removeEventListener('blur', this.boundHandlers.onWindowBlur);

        // Remove Media/Interaction Listeners
        const mediaGroup = this.domLayer.getMedia();
        if (mediaGroup && mediaGroup.video && this.boundHandlers.onVideoPlay) {
            mediaGroup.video.removeEventListener('play', this.boundHandlers.onVideoPlay);
            mediaGroup.video.removeEventListener('pause', this.boundHandlers.onVideoPause);
            mediaGroup.video.removeEventListener('ended', this.boundHandlers.onVideoEnded);
        }

        const contentGroup = this.domLayer.getContent();
        if (contentGroup && contentGroup.wrapper && this.boundHandlers.onPointerEnter) {
            contentGroup.wrapper.removeEventListener('pointerenter', this.boundHandlers.onPointerEnter);
            contentGroup.wrapper.removeEventListener('pointerleave', this.boundHandlers.onPointerLeave);
        }

        HeroMotionEvents.instances.delete(this.root);
        HeroMotionEvents._log('Destroyed successfully.');
    }
}
