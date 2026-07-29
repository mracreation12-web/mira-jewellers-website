/**
 * MIRA JEWELLERS — NAVIGATION RESPONSIVE LAYER
 * Monitors screen size changes, device breakpoints, safe-area bounds and orientation.
 */

export class NavigationResponsive {
    static instances = new WeakMap();

    static init(root, eventsLayer) {
        if (!root || !eventsLayer) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationResponsive(root, eventsLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, eventsLayer) {
        this.root = root;
        this.eventsLayer = eventsLayer;
        this.boundHandlers = {};
        
        this.breakpoints = {
            desktop: 1024,
            tablet: 768
        };

        this.currentBreakpoint = this._getBreakpoint();
        this._setupListeners();
    }

    _getBreakpoint() {
        const w = window.innerWidth;
        if (w >= this.breakpoints.desktop) return 'desktop';
        if (w >= this.breakpoints.tablet) return 'tablet';
        return 'mobile';
    }

    _setupListeners() {
        // Safe Debounced Resize
        let resizeTimeout;
        this.boundHandlers.onResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                const newBp = this._getBreakpoint();
                this.eventsLayer.emit('navigation:resize', {
                    width: window.innerWidth,
                    height: window.innerHeight,
                    breakpoint: newBp
                });
                
                if (newBp !== this.currentBreakpoint) {
                    const prevBp = this.currentBreakpoint;
                    this.currentBreakpoint = newBp;
                    this.eventsLayer.emit('navigation:breakpointChanged', {
                        current: newBp,
                        previous: prevBp
                    });
                }
            }, 150);
        };

        window.addEventListener('resize', this.boundHandlers.onResize, { passive: true });

        // Orientation Change
        this.boundHandlers.onOrientation = () => {
            const orientation = window.screen?.orientation?.type || (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait');
            this.eventsLayer.emit('navigation:orientationChange', { orientation });
        };
        window.addEventListener('orientationchange', this.boundHandlers.onOrientation, { passive: true });
    }

    isDesktop() {
        return this.currentBreakpoint === 'desktop';
    }

    isTablet() {
        return this.currentBreakpoint === 'tablet';
    }

    isMobile() {
        return this.currentBreakpoint === 'mobile';
    }

    getBreakpoint() {
        return this.currentBreakpoint;
    }

    destroy() {
        window.removeEventListener('resize', this.boundHandlers.onResize);
        window.removeEventListener('orientationchange', this.boundHandlers.onOrientation);
        NavigationResponsive.instances.delete(this.root);
    }
}
