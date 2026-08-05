/**
 * MIRA JEWELLERS — NAVIGATION ANIMATION LAYER
 * Master GSAP timeline builder. Consumes Motion Tokens. Supports Reduced Motion.
 */

import { getNavMotionTokens } from './navigation-tokens.js';

export class NavigationAnimation {
    static init(root, domLayer, eventsLayer, stateLayer, registryLayer, responsiveLayer) {
        return new NavigationAnimation(root, domLayer, eventsLayer, stateLayer, registryLayer, responsiveLayer);
    }

    constructor(root, domLayer, eventsLayer, stateLayer, registryLayer, responsiveLayer) {
        this.root = root;
        this.dom = domLayer;
        this.eventsLayer = eventsLayer;
        this.state = stateLayer;
        this.registry = registryLayer;
        this.responsive = responsiveLayer;

        this.tokens = getNavMotionTokens(this.responsive.isDesktop());
        
        this._setupBindings();
    }

    _setupBindings() {
        this.eventsLayer.subscribe('navigation:breakpointChanged', () => {
            this.tokens = getNavMotionTokens(this.responsive.isDesktop());
        });
    }

    enter() {
        const header = this.dom.get('header');
        const logo = this.dom.get('logoContainer');
        const links = this.dom.get('navLinks');
        const actions = this.dom.get('navActions');
        const cta = this.dom.get('appointmentCta');

        if (!header) return;

        const tl = gsap.timeline();
        
        if (this.state.getState().isReducedMotion) {
            tl.fromTo(header, { opacity: 0 }, { opacity: 1, duration: this.tokens.Duration.FAST });
            return;
        }

        tl.fromTo(header, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: this.tokens.Duration.SLOW, ease: this.tokens.Ease.LUXURY_OUT });
        
        if (logo) {
            tl.fromTo(logo, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY }, '-=0.4');
        }

        if (links && links.length > 0) {
            tl.fromTo(links, { opacity: 0, y: -5 }, { opacity: 1, y: 0, duration: this.tokens.Duration.NORMAL, stagger: 0.05, ease: this.tokens.Ease.LUXURY }, '-=0.3');
        }

        if (actions) {
            tl.fromTo(actions.children, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: this.tokens.Duration.FAST, stagger: 0.04, ease: this.tokens.Ease.LUXURY }, '-=0.2');
        }

        if (cta) {
            tl.fromTo(cta, { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY }, '-=0.2');
        }

        this.registry.registerTimeline('enter', tl);
    }

    setTransparent(animate = true) {
        const header = this.dom.get('header');
        if (!header) return;

        header.classList.remove('scrolled');
        const duration = animate ? this.tokens.Duration.NORMAL : 0;
        gsap.to(header, {
            backgroundColor: 'rgba(255, 255, 255, 0)',
            borderBottomColor: 'rgba(255, 255, 255, 0)',
            boxShadow: 'none',
            duration: duration,
            ease: this.tokens.Ease.LUXURY
        });
    }

    setSolid(animate = true) {
        const header = this.dom.get('header');
        if (!header) return;

        header.classList.add('scrolled');
        const duration = animate ? this.tokens.Duration.NORMAL : 0;
        const theme = document.documentElement.getAttribute('data-theme') || 'light';
        const bgColor = theme === 'dark' ? 'rgba(10, 10, 10, 0.8)' : 'rgba(255, 255, 255, 0.8)';
        const borderColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.08)';
        const shadow = theme === 'dark' ? '0 4px 30px rgba(0, 0, 0, 0.15)' : '0 4px 30px rgba(0, 0, 0, 0.03)';

        gsap.to(header, {
            backgroundColor: bgColor,
            borderBottomColor: borderColor,
            boxShadow: shadow,
            duration: duration,
            ease: this.tokens.Ease.LUXURY
        });
    }

    hideHeader() {
        const header = this.dom.get('header');
        if (!header) return;

        gsap.to(header, {
            yPercent: -100,
            duration: this.tokens.Duration.NORMAL,
            ease: this.tokens.Ease.LUXURY_OUT
        });
    }

    showHeader() {
        const header = this.dom.get('header');
        if (!header) return;

        gsap.to(header, {
            yPercent: 0,
            duration: this.tokens.Duration.NORMAL,
            ease: this.tokens.Ease.LUXURY_OUT
        });
    }

    animateSearchOpen(overlay) {
        if (!overlay) return;

        const tl = gsap.timeline();
        overlay.style.display = 'flex';
        overlay.style.visibility = 'visible';

        if (this.state.getState().isReducedMotion) {
            tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: this.tokens.Duration.FAST });
            return;
        }

        tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY })
          .fromTo(overlay.querySelector('.search-container'), { y: -20, scale: 0.98 }, { y: 0, scale: 1, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT }, '-=0.3')
          .fromTo(overlay.querySelectorAll('.search-section, .search-featured-col'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: this.tokens.Duration.NORMAL, stagger: 0.05, ease: this.tokens.Ease.LUXURY }, '-=0.2');

        this.registry.registerTimeline('searchOpen', tl);
    }

    animateSearchClose(overlay, callback) {
        if (!overlay) return;

        const tl = gsap.timeline({
            onComplete: () => {
                overlay.style.display = 'none';
                overlay.style.visibility = 'hidden';
                if (callback) callback();
            }
        });

        if (this.state.getState().isReducedMotion) {
            tl.to(overlay, { opacity: 0, duration: this.tokens.Duration.FAST });
            return;
        }

        tl.to(overlay.querySelector('.search-container'), { y: -10, scale: 0.98, opacity: 0, duration: this.tokens.Duration.FAST, ease: this.tokens.Ease.LUXURY })
          .to(overlay, { opacity: 0, duration: this.tokens.Duration.FAST, ease: this.tokens.Ease.LINEAR }, '-=0.1');

        this.registry.registerTimeline('searchClose', tl);
    }

    animateDrawerOpen(drawer, overlay) {
        console.log("NavigationAnimation: animateDrawerOpen() called - drawer:", drawer, "overlay:", overlay);
        if (!drawer || !overlay) return;

        // Kill any existing drawer/overlay tweens to prevent conflicts
        gsap.killTweensOf(drawer);
        gsap.killTweensOf(overlay);
        gsap.killTweensOf(drawer.querySelectorAll('.drawer-link'));
        gsap.killTweensOf(drawer.querySelector('.drawer-footer'));

        const tl = gsap.timeline();

        if (this.state.getState().isReducedMotion) {
            gsap.set(drawer, { x: 0, xPercent: 0, opacity: 1 });
            tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: this.tokens.Duration.FAST });
            return;
        }

        // Ensure drawer starts off-screen, fully opaque, and clears any parsed pixel translation from CSS
        gsap.set(drawer, { x: 0, xPercent: -100, opacity: 1 });

        tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LINEAR })
          .to(drawer, { x: 0, xPercent: 0, duration: 0.4, ease: this.tokens.Ease.LUXURY_OUT }, '-=0.3')
          .fromTo(drawer.querySelectorAll('.drawer-link'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: this.tokens.Duration.FAST, stagger: 0.04, ease: this.tokens.Ease.LUXURY }, '-=0.2')
          .fromTo(drawer.querySelector('.drawer-footer'), { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT }, '-=0.1');

        this.registry.registerTimeline('drawerOpen', tl);
    }

    animateDrawerClose(drawer, overlay, callback) {
        if (!drawer || !overlay) return;

        // Kill any existing drawer/overlay tweens to prevent conflicts
        gsap.killTweensOf(drawer);
        gsap.killTweensOf(overlay);
        gsap.killTweensOf(drawer.querySelectorAll('.drawer-link'));
        gsap.killTweensOf(drawer.querySelector('.drawer-footer'));

        const tl = gsap.timeline({
            onComplete: () => {
                // Reset all inline styles GSAP set on children
                gsap.set(drawer.querySelectorAll('.drawer-link'), { clearProps: 'opacity,x' });
                const footer = drawer.querySelector('.drawer-footer');
                if (footer) gsap.set(footer, { clearProps: 'opacity,y' });
                if (callback) callback();
            }
        });

        if (this.state.getState().isReducedMotion) {
            tl.to(drawer, { x: 0, xPercent: -100, duration: this.tokens.Duration.FAST })
              .to(overlay, { opacity: 0, duration: this.tokens.Duration.FAST }, '-=0.1');
            return;
        }

        tl.to(drawer, { x: 0, xPercent: -100, duration: 0.35, ease: this.tokens.Ease.LUXURY })
          .to(overlay, { opacity: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LINEAR }, '-=0.25');

        this.registry.registerTimeline('drawerClose', tl);
    }

    animateMegaMenuOpen(placeholder) {
        if (!placeholder) return;
        
        gsap.killTweensOf(placeholder);
        placeholder.style.display = 'block';
        placeholder.style.visibility = 'visible';

        if (this.state.getState().isReducedMotion) {
            gsap.fromTo(placeholder, { opacity: 0 }, { opacity: 1, duration: this.tokens.Duration.FAST });
            return;
        }

        gsap.fromTo(placeholder, 
            { opacity: 0, y: 8 }, 
            { opacity: 1, y: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT }
        );
    }

    animateMegaMenuClose(placeholder, callback) {
        if (!placeholder) return;

        gsap.killTweensOf(placeholder);
        if (this.state.getState().isReducedMotion) {
            gsap.to(placeholder, { 
                opacity: 0, 
                duration: this.tokens.Duration.FAST,
                onComplete: () => {
                    placeholder.style.display = 'none';
                    placeholder.style.visibility = 'hidden';
                    if (callback) callback();
                }
            });
            return;
        }

        gsap.to(placeholder, {
            opacity: 0,
            y: 8,
            duration: this.tokens.Duration.FAST,
            ease: this.tokens.Ease.LUXURY,
            onComplete: () => {
                placeholder.style.display = 'none';
                placeholder.style.visibility = 'hidden';
                if (callback) callback();
            }
        });
    }

    destroy() {
        // Cleaned up via registry
    }
}
