/**
 * MIRA JEWELLERS — HERO JAVASCRIPT MODULE
 * Enterprise Architecture
 *
 * Provides DOM caching, state management, accessibility, 
 * performance observers, and future GSAP hooks.
 */

export class HeroController {
    // -------------------------------------------------------------------------
    // 1. INITIALIZATION & SETUP
    // -------------------------------------------------------------------------

    static instances = new WeakMap();

    /**
     * Factory pattern to prevent duplicate initialization on the same node.
     * @param {HTMLElement} rootElement - The .site-hero container.
     */
    static init(rootElement) {
        if (!rootElement) {
            console.warn('HeroController: rootElement is missing.');
            return null;
        }

        if (this.instances.has(rootElement)) {
            console.warn('HeroController: Already initialized on this element.');
            return this.instances.get(rootElement);
        }

        const instance = new HeroController(rootElement);
        this.instances.set(rootElement, instance);
        return instance;
    }

    constructor(rootElement) {
        this.root = rootElement;

        // ---------------------------------------------------------------------
        // 2. DOM CACHING
        // ---------------------------------------------------------------------
        this.dom = {
            media: this.root.querySelector('.site-hero__media'),
            mediaImg: this.root.querySelector('.site-hero__media img'),
            mediaVideo: this.root.querySelector('.site-hero__media video'),
            content: this.root.querySelector('.site-hero__content'),
            headline: this.root.querySelector('.site-hero__headline'),
            paragraph: this.root.querySelector('.site-hero__subheading, .site-hero__paragraph'),
            ctaPrimary: this.root.querySelector('.site-hero__cta--primary'),
            ctaSecondary: this.root.querySelector('.site-hero__cta--secondary'),
            trustBar: this.root.querySelector('.site-hero__trust'),
            scrollIndicator: this.root.querySelector('.site-hero__scroll-indicator')
        };

        if (!this.validateDOM()) return; // Gracefully fail if critical nodes are missing.

        // ---------------------------------------------------------------------
        // 3. STATE SYSTEM
        // ---------------------------------------------------------------------
        this.state = {
            isLoaded: false,
            isVisible: false,
            isReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            isHovered: false,
            viewportSize: this.getViewportSize(),
            scrollActive: false,
            mediaLoaded: false
        };

        this.observers = {};
        this.boundHandlers = {};

        this.setup();
    }

    validateDOM() {
        // Only content and headline are strictly necessary to not crash
        if (!this.dom.content || !this.dom.headline) {
            console.warn('HeroController: Missing critical DOM nodes (content or headline).');
            return false;
        }
        return true;
    }

    setup() {
        this.bindEvents();
        this.setupObservers();
        this.handleMediaLoad();

        // Mark as initialized
        this.updateState({ isLoaded: true });

        // Future Hook: GSAP Timeline could start here.
        this.dispatchHook('hero:ready');
    }

    // -------------------------------------------------------------------------
    // 4. PERFORMANCE & OBSERVERS
    // -------------------------------------------------------------------------

    setupObservers() {
        // IntersectionObserver for visibility
        const ioOptions = {
            root: null,
            rootMargin: '0px',
            threshold: [0, 0.1, 0.5, 1.0]
        };

        this.observers.intersection = new IntersectionObserver(this.handleIntersection.bind(this), ioOptions);
        this.observers.intersection.observe(this.root);

        // ResizeObserver for tracking responsive bounds without polling window.resize
        this.observers.resize = new ResizeObserver(this.debounce(this.handleResize.bind(this), 150));
        this.observers.resize.observe(this.root);

        // Track Reduced Motion preference dynamically
        this.boundHandlers.motionPref = (e) => this.updateState({ isReducedMotion: e.matches });
        window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', this.boundHandlers.motionPref);
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            const isVisible = entry.isIntersecting;

            if (isVisible !== this.state.isVisible) {
                this.updateState({ isVisible });
                this.dispatchHook(isVisible ? 'hero:enter' : 'hero:exit');
            }

            // Expose precise scroll ratio for future GSAP ScrollTrigger
            this.root.style.setProperty('--hero-intersection-ratio', entry.intersectionRatio.toFixed(3));
        });
    }

    handleResize(entries) {
        // Avoid layout thrashing; batch reads
        requestAnimationFrame(() => {
            const newSize = this.getViewportSize();
            if (newSize !== this.state.viewportSize) {
                this.updateState({ viewportSize: newSize });
                this.dispatchHook('hero:resize', { size: newSize });
            }
        });
    }

    getViewportSize() {
        const width = window.innerWidth;
        if (width >= 1440) return 'ultrawide';
        if (width >= 1024) return 'desktop';
        if (width >= 768) return 'tablet';
        return 'mobile';
    }

    // -------------------------------------------------------------------------
    // 5. EVENT & INTERACTION SYSTEM
    // -------------------------------------------------------------------------

    bindEvents() {
        // Bind Contexts once
        this.boundHandlers.mouseEnter = () => this.handleHover(true);
        this.boundHandlers.mouseLeave = () => this.handleHover(false);
        this.boundHandlers.scroll = this.throttle(this.handleScroll.bind(this), 50);
        this.boundHandlers.focusIn = this.handleFocus.bind(this);
        this.boundHandlers.focusOut = this.handleBlur.bind(this);

        // Mouse Hover (Desktop primarily)
        this.root.addEventListener('mouseenter', this.boundHandlers.mouseEnter, { passive: true });
        this.root.addEventListener('mouseleave', this.boundHandlers.mouseLeave, { passive: true });

        // Scroll Logic
        window.addEventListener('scroll', this.boundHandlers.scroll, { passive: true });

        // Accessibility & Keyboard Focus tracking on CTAs
        if (this.dom.ctaPrimary) {
            this.dom.ctaPrimary.addEventListener('focusin', this.boundHandlers.focusIn);
            this.dom.ctaPrimary.addEventListener('focusout', this.boundHandlers.focusOut);
        }
        if (this.dom.ctaSecondary) {
            this.dom.ctaSecondary.addEventListener('focusin', this.boundHandlers.focusIn);
            this.dom.ctaSecondary.addEventListener('focusout', this.boundHandlers.focusOut);
        }
    }

    handleHover(isHovering) {
        if (this.state.isHovered === isHovering) return;
        this.updateState({ isHovered: isHovering });
        this.root.classList.toggle('is-hovered', isHovering);
    }

    handleFocus(e) {
        e.target.classList.add('is-focused');
        this.updateState({ hasFocus: true });
    }

    handleBlur(e) {
        e.target.classList.remove('is-focused');
        this.updateState({ hasFocus: false });
    }

    handleScroll() {
        if (!this.state.isVisible) return; // Do not calculate if Hero is out of view

        const scrolled = window.scrollY > 50;
        if (scrolled !== this.state.scrollActive) {
            this.updateState({ scrollActive: scrolled });

            // Interaction: Fade out scroll indicator on scroll
            if (this.dom.scrollIndicator) {
                this.dom.scrollIndicator.style.opacity = scrolled ? '0' : '1';
                // Remove from accessibility tree when faded out
                this.dom.scrollIndicator.setAttribute('aria-hidden', scrolled ? 'true' : 'false');
            }
        }
    }

    // -------------------------------------------------------------------------
    // 6. MEDIA MANAGEMENT & ACCESSIBILITY
    // -------------------------------------------------------------------------

    handleMediaLoad() {
        if (this.dom.mediaImg) {
            if (this.dom.mediaImg.complete) {
                this.setMediaLoaded();
            } else {
                this.dom.mediaImg.addEventListener('load', () => this.setMediaLoaded(), { once: true });
            }
        }

        if (this.dom.mediaVideo) {
            // Future video autoplay/poster handling
            this.dom.mediaVideo.addEventListener('loadeddata', () => this.setMediaLoaded(), { once: true });

            // Respect accessibility reduced motion for video autoplay
            if (this.state.isReducedMotion) {
                this.dom.mediaVideo.pause();
            }
        }
    }

    setMediaLoaded() {
        this.updateState({ mediaLoaded: true });
        this.root.classList.add('is-media-loaded');
        this.dispatchHook('hero:mediaReady');
    }

    // -------------------------------------------------------------------------
    // 7. UTILS & STATE UPDATER
    // -------------------------------------------------------------------------

    updateState(newState) {
        const prevState = { ...this.state };
        this.state = { ...this.state, ...newState };

        // Diff check for crucial accessibility updates
        if (prevState.isReducedMotion !== this.state.isReducedMotion) {
            this.handleReducedMotionChange(this.state.isReducedMotion);
        }
    }

    handleReducedMotionChange(isReduced) {
        if (this.dom.mediaVideo) {
            isReduced ? this.dom.mediaVideo.pause() : this.dom.mediaVideo.play();
        }
        this.dispatchHook('hero:motionPreferenceChanged', { isReduced });
    }

    dispatchHook(eventName, detail = {}) {
        const event = new CustomEvent(eventName, { detail });
        this.root.dispatchEvent(event);
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // -------------------------------------------------------------------------
    // 8. PUBLIC API & CLEANUP
    // -------------------------------------------------------------------------

    getState() {
        // Return a frozen copy to prevent accidental mutation
        return Object.freeze({ ...this.state });
    }

    refresh() {
        // Used by CMS or resize events to re-calculate layouts if needed
        this.handleResize();
    }

    destroy() {
        // Disconnect Observers
        if (this.observers.intersection) this.observers.intersection.disconnect();
        if (this.observers.resize) this.observers.resize.disconnect();

        // Remove Event Listeners
        window.removeEventListener('scroll', this.boundHandlers.scroll);
        window.matchMedia('(prefers-reduced-motion: reduce)').removeEventListener('change', this.boundHandlers.motionPref);

        this.root.removeEventListener('mouseenter', this.boundHandlers.mouseEnter);
        this.root.removeEventListener('mouseleave', this.boundHandlers.mouseLeave);

        if (this.dom.ctaPrimary) {
            this.dom.ctaPrimary.removeEventListener('focusin', this.boundHandlers.focusIn);
            this.dom.ctaPrimary.removeEventListener('focusout', this.boundHandlers.focusOut);
        }
        if (this.dom.ctaSecondary) {
            this.dom.ctaSecondary.removeEventListener('focusin', this.boundHandlers.focusIn);
            this.dom.ctaSecondary.removeEventListener('focusout', this.boundHandlers.focusOut);
        }

        // Clear instance registry
        HeroController.instances.delete(this.root);

        console.log('HeroController: Destroyed successfully.');
    }
}
