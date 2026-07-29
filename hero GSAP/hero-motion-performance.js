/**
 * MIRA JEWELLERS — HERO MOTION PERFORMANCE LAYER
 * Phase 05 — Production Foundation
 *
 * Centralized GSAP memory management and performance optimizations.
 * Handles GSAP Contexts, MatchMedia, QuickSetters, RAF loops, and visibility pausing.
 * NO animations, NO state mutation.
 */

export class HeroMotionPerformance {
    static instances = new WeakMap();

    // Development-only logging helper
    static _isDev() {
        return typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
    }

    static _log(...args) {
        if (HeroMotionPerformance._isDev()) console.log('HeroMotionPerf:', ...args);
    }

    static _warn(...args) {
        if (HeroMotionPerformance._isDev()) console.warn('HeroMotionPerf:', ...args);
    }

    /**
     * Factory pattern to ensure single instantiation per root node.
     * @param {HTMLElement} root - The .site-hero container.
     * @param {HeroMotionEvents} eventsLayer - The initialized Event Bus instance.
     */
    static init(root, eventsLayer) {
        if (!root || !eventsLayer || typeof gsap === 'undefined') {
            HeroMotionPerformance._warn('Root element, Events Layer, or GSAP is missing.');
            return null;
        }

        if (this.instances.has(root)) {
            return this.instances.get(root);
        }

        const instance = new HeroMotionPerformance(root, eventsLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, eventsLayer) {
        this.root = root;
        this.eventsLayer = eventsLayer;

        // Memory Tracking Caches for perfect GC
        this.caches = {
            contexts: new Set(),
            timelines: new Map(),
            matchMedia: new Set(),
            quickSetters: new Map(),
            tickers: new Map()
        };

        this.state = Object.seal({
            isPaused: false,
            isVisible: document.visibilityState === 'visible'
        });

        this.boundHandlers = {};
        this._bindVisibility();
    }

    // -------------------------------------------------------------------------
    // 1. GSAP CONTEXT & MATCHMEDIA MANAGEMENT
    // -------------------------------------------------------------------------

    /**
     * Creates a GC-safe GSAP context scoped to a specific element.
     */
    createContext(scope = this.root) {
        const ctx = gsap.context(() => { }, scope);
        this.caches.contexts.add(ctx);
        return ctx;
    }

    /**
     * Creates a GC-safe GSAP matchMedia instance.
     */
    createMatchMedia(scope = this.root) {
        const mm = gsap.matchMedia(scope);
        this.caches.matchMedia.add(mm);
        return mm;
    }

    /**
     * Registers a timeline for automatic battery-saver pausing and cleanup.
     */
    registerTimeline(id, timeline) {
        if (!timeline) return;
        this.caches.timelines.set(id, timeline);
        if (this.state.isPaused) timeline.pause();
    }

    // -------------------------------------------------------------------------
    // 2. ADVANCED PERFORMANCE ARCHITECTURE
    // -------------------------------------------------------------------------

    /**
     * Prepares high-performance property setters (e.g. for mouse tracking/parallax).
     */
    registerQuickSetter(id, target, property, unit = '') {
        const setter = gsap.quickSetter(target, property, unit);
        this.caches.quickSetters.set(id, setter);
        return setter;
    }

    /**
     * Centralized RAF loop management tied into GSAP's highly optimized ticker.
     */
    addFrameTicker(id, callback) {
        if (this.caches.tickers.has(id)) return;

        // Wrap the callback to respect the module's pause state without killing the global ticker
        const tickWrapper = (time, deltaTime, frame) => {
            if (!this.state.isPaused) {
                callback(time, deltaTime, frame);
            }
        };

        this.caches.tickers.set(id, tickWrapper);
        gsap.ticker.add(tickWrapper);
    }

    removeFrameTicker(id) {
        if (this.caches.tickers.has(id)) {
            gsap.ticker.remove(this.caches.tickers.get(id));
            this.caches.tickers.delete(id);
        }
    }

    // -------------------------------------------------------------------------
    // 3. VISIBILITY & BATTERY OPTIMIZATION
    // -------------------------------------------------------------------------

    _bindVisibility() {
        this.boundHandlers.onVisibility = (payload) => {
            const isVisible = payload.metadata ? payload.metadata.state === 'visible' : document.visibilityState === 'visible';
            this.state.isVisible = isVisible;
            if (isVisible) {
                this.resume();
            } else {
                this.pause();
            }
        };

        this.boundHandlers.onBlur = () => this.pause();
        this.boundHandlers.onFocus = () => this.resume();

        // Subscribe to normalized events from Event Bus
        this.eventsLayer.subscribe('hero:visibilityChange', this.boundHandlers.onVisibility);
        this.eventsLayer.subscribe('hero:windowBlur', this.boundHandlers.onBlur);
        this.eventsLayer.subscribe('hero:windowFocus', this.boundHandlers.onFocus);
    }

    pause() {
        if (this.state.isPaused) return;
        this.state.isPaused = true;

        // Safely sleep all registered Hero timelines to save CPU/Battery
        this.caches.timelines.forEach(timeline => {
            if (timeline.isActive()) {
                timeline._wasPlaying = true; // Store localized intent
                timeline.pause();
            }
        });

        HeroMotionPerformance._log('Timelines paused (Battery Saver)');
    }

    resume() {
        if (!this.state.isPaused || !this.state.isVisible) return;
        this.state.isPaused = false;

        // Wake timelines that were actively playing before the pause
        this.caches.timelines.forEach(timeline => {
            if (timeline._wasPlaying) {
                timeline.play();
                delete timeline._wasPlaying;
            }
        });

        HeroMotionPerformance._log('Timelines resumed');
    }

    // -------------------------------------------------------------------------
    // 4. PUBLIC API & CLEANUP
    // -------------------------------------------------------------------------

    getPerformanceState() {
        return Object.freeze({
            isPaused: this.state.isPaused,
            isVisible: this.state.isVisible,
            activeContexts: this.caches.contexts.size,
            activeTimelines: this.caches.timelines.size,
            activeTickers: this.caches.tickers.size
        });
    }

    refresh() {
        // Prepare future ScrollTrigger batch refreshing if needed
    }

    cleanup() {
        // 1. Remove event listeners
        this.eventsLayer.unsubscribe('hero:visibilityChange', this.boundHandlers.onVisibility);
        this.eventsLayer.unsubscribe('hero:windowBlur', this.boundHandlers.onBlur);
        this.eventsLayer.unsubscribe('hero:windowFocus', this.boundHandlers.onFocus);

        // 2. Kill all registered tickers
        this.caches.tickers.forEach(tickWrapper => gsap.ticker.remove(tickWrapper));
        this.caches.tickers.clear();

        // 3. Kill all registered timelines
        this.caches.timelines.forEach(timeline => timeline.kill());
        this.caches.timelines.clear();

        // 4. Revert all MatchMedia instances
        this.caches.matchMedia.forEach(mm => mm.revert());
        this.caches.matchMedia.clear();

        // 5. Revert all GSAP Contexts
        this.caches.contexts.forEach(ctx => ctx.revert());
        this.caches.contexts.clear();

        this.caches.quickSetters.clear();
    }

    destroy() {
        this.cleanup();
        HeroMotionPerformance.instances.delete(this.root);
        HeroMotionPerformance._log('Destroyed successfully. Memory released.');
    }
}
