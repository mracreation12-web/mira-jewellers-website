/**
 * MIRA JEWELLERS — ENTERPRISE NAVIGATION CONTROLLER
 * Master orchestrator initializing and binding all modules.
 */

import { NavigationEvents } from './navigation-events.js?v=2';
import { NavigationDOM } from './navigation-dom.js?v=2';
import { NavigationState } from './navigation-state.js?v=2';
import { NavigationRegistry } from './navigation-registry.js?v=2';
import { NavigationAccessibility } from './navigation-accessibility.js?v=2';
import { NavigationTheme } from './navigation-theme.js?v=2';
import { NavigationResponsive } from './navigation-responsive.js?v=2';
import { NavigationPerformance } from './navigation-performance.js?v=2';
import { NavigationSearch } from './navigation-search.js?v=2';
import { NavigationMegaMenu } from './navigation-mega-menu.js?v=2';
import { NavigationMobile } from './navigation-mobile.js?v=2';
import { NavigationAnimation } from './navigation-animation.js?v=2';
import { NavigationRouter } from './navigation-router.js?v=2';
import { CollectionsController } from '../src/collections/collections-controller.js';

export class NavigationController {
    static instances = new WeakMap();

    static init(root) {
        if (!root) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationController(root);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root) {
        this.root = root;

        // 1. Boot up event system first
        this.events = NavigationEvents.init(root);
        this.events.emit('navigation:init');

        // 2. Cache DOM elements
        this.dom = NavigationDOM.init(root);
        if (!this.dom.validate()) {
            console.error('NavigationController: DOM Validation failed. Teardown initiated.');
            this.destroy();
            return;
        }

        // 3. Boot State, Registry, A11y, Theme, Responsive and Performance Layers
        this.state = NavigationState.init(root, this.events);
        this.registry = NavigationRegistry.init(root);
        this.a11y = NavigationAccessibility.init(root, this.dom, this.events);
        this.theme = NavigationTheme.init(root, this.events);
        this.responsive = NavigationResponsive.init(root, this.events);
        this.perf = NavigationPerformance.init(root, this.events);

        // 4. Initialize components
        this.search = NavigationSearch.init(root, this.dom, this.events, this.a11y);
        this.megaMenu = NavigationMegaMenu.init(root, this.dom, this.events);
        this.mobile = NavigationMobile.init(root, this.dom, this.events, this.a11y);

        // 4.5 Initialize routing system
        this.router = NavigationRouter.init(root, this.events, this.state, this.dom);

        // 4.6 Initialize Enterprise Collections System
        this.collections = CollectionsController.init(this.router);

        // 5. Initialize GSAP animations orchestrator
        this.animation = NavigationAnimation.init(root, this.dom, this.events, this.state, this.registry, this.responsive);

        // 6. Bind core loops
        this._setupScrollLogic();
        this._setupStateBindings();

        // 7. Entrance Animation
        this.animation.enter();

        this.events.emit('navigation:ready');
    }

    _setupScrollLogic() {
        let lastScrollTop = 0;
        const hideThreshold = 200;
        const scrollThreshold = 10;
        let ticking = false;

        const updateScrollState = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;

            // Sync with Hero element height
            const hero = document.querySelector('.site-hero');
            const heroHeight = hero ? hero.offsetHeight : 400;
            const threshold = Math.min(100, heroHeight - 88);

            if (scrollTop > threshold) {
                if (this.state.getState().transparency === 'Transparent') {
                    this.state.updateState({ transparency: 'Solid' });
                }
            } else {
                if (scrollTop <= threshold) {
                    if (this.state.getState().transparency === 'Solid') {
                        this.state.updateState({ transparency: 'Transparent' });
                    }
                }
            }

            // Visibility / Pinned state: Hide on scroll down, show on scroll up
            if (scrollTop > lastScrollTop && scrollTop > hideThreshold) {
                if (this.state.getState().visibility !== 'Hidden' && 
                    this.state.getState().mobileMenu === 'Closed' && 
                    this.state.getState().search === 'Closed') {
                    this.state.updateState({ visibility: 'Hidden', scrollDirection: 'ScrollingDown' });
                }
            } else if (scrollTop < lastScrollTop) {
                if (this.state.getState().visibility === 'Hidden') {
                    this.state.updateState({ visibility: 'Visible', scrollDirection: 'ScrollingUp' });
                }
            }

            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollState);
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        this.boundOnScroll = onScroll;
        
        // Initial run to capture scroll position on load (e.g. reload in middle of page)
        updateScrollState();
    }

    _setupStateBindings() {
        // Transparent transition
        this.events.subscribe('navigation:transparent', () => {
            this.animation.setTransparent(true);
        });

        // Solid transition
        this.events.subscribe('navigation:solid', () => {
            this.animation.setSolid(true);
        });

        // Hide navigation
        this.events.subscribe('navigation:hide', () => {
            this.animation.hideHeader();
        });

        // Show navigation
        this.events.subscribe('navigation:show', () => {
            this.animation.showHeader();
        });

        // Request Search open/close
        this.events.subscribe('navigation:requestSearchOpen', () => {
            this.state.updateState({ search: 'Open' });
        });

        this.events.subscribe('navigation:requestSearchClose', () => {
            this.state.updateState({ search: 'Closed' });
        });

        // Search state responses
        this.events.subscribe('navigation:searchOpen', () => {
            this.search.open();
            this.animation.animateSearchOpen(this.dom.get('searchOverlay'));
        });

        this.events.subscribe('navigation:searchClosed', () => {
            this.search.close();
            this.animation.animateSearchClose(this.dom.get('searchOverlay'));
        });

        // Request Drawer open/close
        this.events.subscribe('navigation:requestDrawerOpen', () => {
            this.state.updateState({ mobileMenu: 'Open' });
        });

        this.events.subscribe('navigation:requestDrawerClose', () => {
            this.state.updateState({ mobileMenu: 'Closed' });
        });

        // Mobile drawer state responses
        this.events.subscribe('navigation:drawerOpen', () => {
            this.mobile.open();
            this.animation.animateDrawerOpen(this.dom.get('mobileDrawer'), this.dom.get('drawerOverlay'));
        });

        this.events.subscribe('navigation:drawerClosed', () => {
            this.mobile.close();
            this.animation.animateDrawerClose(this.dom.get('mobileDrawer'), this.dom.get('drawerOverlay'));
        });

        // Request Mega Menu open/close
        this.events.subscribe('navigation:requestMegaMenuOpen', (payload) => {
            this.state.updateState({ megaMenu: 'Open' });
            const item = payload?.metadata?.item || payload?.item;
            const placeholder = item ? item.querySelector('.mega-menu-placeholder') : null;
            if (placeholder) {
                this.animation.animateMegaMenuOpen(placeholder);
            }
        });

        this.events.subscribe('navigation:requestMegaMenuClose', (payload) => {
            this.state.updateState({ megaMenu: 'Closed' });
            const item = payload?.metadata?.item || payload?.item;
            const placeholder = item ? item.querySelector('.mega-menu-placeholder') : null;
            if (placeholder) {
                this.animation.animateMegaMenuClose(placeholder);
            }
        });
        
        // Sync layout on theme changed
        this.events.subscribe('theme:changed', () => {
            if (this.state.getState().transparency === 'Solid') {
                this.animation.setSolid(false);
            }
        });
    }

    _setupDebugOverlay() {
        const debugPanel = document.createElement('div');
        debugPanel.id = 'nav-debug-panel';
        debugPanel.style.cssText = `
            position: fixed;
            bottom: 12px;
            right: 12px;
            background: rgba(10, 10, 10, 0.95);
            color: #C49A52;
            padding: 16px;
            font-family: monospace;
            font-size: 11px;
            border: 1px solid #C49A52;
            z-index: 99999;
            width: 260px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.6);
            line-height: 1.5;
            letter-spacing: 0.05em;
            pointer-events: none;
        `;
        document.body.appendChild(debugPanel);

        const updateDebug = () => {
            if (this.state.getState().isDestroyed) {
                debugPanel.remove();
                return;
            }
            const state = this.state.getState();
            const fps = this.perf.getFPS();
            debugPanel.innerHTML = `
                <div style="font-weight: bold; border-bottom: 1px solid #C49A52; margin-bottom: 8px; padding-bottom: 4px; color: #FFFFFF;">MIRA NAV DEBUG ENGINE</div>
                <div>STATE: ${state.isAnimating ? 'Animating' : 'Idle'}</div>
                <div>BREAKPOINT: ${this.responsive.getBreakpoint().toUpperCase()}</div>
                <div>SCROLL Y: ${window.scrollY}px</div>
                <div>TRANSPARENCY: ${state.transparency}</div>
                <div>VISIBILITY: ${state.visibility}</div>
                <div>SEARCH: ${state.search}</div>
                <div>DRAWER: ${state.mobileMenu}</div>
                <div>MEGA MENU: ${state.megaMenu}</div>
                <div>ROUTE: ${this.router && this.router.getCurrentRoute() ? this.router.getCurrentRoute().path : '/'}</div>
                <div>FPS: ${fps}</div>
            `;
            requestAnimationFrame(updateDebug);
        };
        requestAnimationFrame(updateDebug);
    }

    destroy() {
        this.events.emit('navigation:destroy');

        if (this.boundOnScroll) {
            window.removeEventListener('scroll', this.boundOnScroll);
        }

        // Destroy layers
        if (this.router) {
            this.router.destroy();
        }
        this.search.destroy();
        this.megaMenu.destroy();
        this.mobile.destroy();
        this.animation.destroy();
        this.perf.destroy();
        this.responsive.destroy();
        this.theme.destroy();
        this.a11y.destroy();
        this.registry.destroy();
        this.state.destroy();
        this.dom.destroy();

        this.events.destroy();

        NavigationController.instances.delete(this.root);
        console.log('NavigationController: Destroyed.');
    }
}
