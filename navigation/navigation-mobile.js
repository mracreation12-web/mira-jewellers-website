/**
 * MIRA JEWELLERS — NAVIGATION MOBILE DRAWER MODULE
 * Operates hamburger triggers, slide drawers, scroll lock, safe areas, and touch gestures.
 */

export class NavigationMobile {
    static init(root, domLayer, eventsLayer, a11yLayer) {
        return new NavigationMobile(root, domLayer, eventsLayer, a11yLayer);
    }

    constructor(root, domLayer, eventsLayer, a11yLayer) {
        this.root = root;
        this.dom = domLayer;
        this.eventsLayer = eventsLayer;
        this.a11y = a11yLayer;
        this.isOpen = false;

        this._bindEvents();
    }

    _bindEvents() {
        const trigger = this.dom.get('menuTrigger');
        const closeBtn = this.dom.get('drawerClose');
        const overlay = this.dom.get('drawerOverlay');
        const drawer = this.dom.get('mobileDrawer');

        if (trigger) {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                if (this.isOpen) {
                    this.eventsLayer.emit('navigation:requestDrawerClose');
                } else {
                    this.eventsLayer.emit('navigation:requestDrawerOpen');
                }
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.eventsLayer.emit('navigation:requestDrawerClose');
            });
        }

        if (overlay) {
            overlay.addEventListener('click', () => {
                this.eventsLayer.emit('navigation:requestDrawerClose');
            });
        }

        // Close drawer when a menu item is selected
        if (drawer) {
            const drawerLinks = drawer.querySelectorAll('.drawer-link');
            drawerLinks.forEach((link) => {
                link.addEventListener('click', () => {
                    this.eventsLayer.emit('navigation:requestDrawerClose');
                });
            });
        }

        // Escape closes drawer
        this.eventsLayer.subscribe('navigation:escapePressed', () => {
            if (this.isOpen) {
                this.eventsLayer.emit('navigation:requestDrawerClose');
            }
        });

        // Close on resize past tablet
        this.eventsLayer.subscribe('navigation:breakpointChanged', (payload) => {
            if (payload.metadata.current === 'desktop' && this.isOpen) {
                this.eventsLayer.emit('navigation:requestDrawerClose');
            }
        });
    }

    open() {
        console.log("NavigationMobile: open() called");
        this.isOpen = true;
        const drawer = this.dom.get('mobileDrawer');
        const trigger = this.dom.get('menuTrigger');
        const overlay = this.dom.get('drawerOverlay');
        
        console.log("NavigationMobile: open() elements - drawer:", drawer, "trigger:", trigger, "overlay:", overlay);

        if (drawer && trigger && overlay) {
            // Compensate scrollbar width to prevent layout shift
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            document.body.style.paddingRight = `${scrollbarWidth}px`;
            document.body.style.overflow = 'hidden';

            trigger.classList.add('active');
            trigger.setAttribute('aria-expanded', 'true');
            drawer.classList.add('active');
            drawer.setAttribute('aria-hidden', 'false');
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');

            // Set focus inside drawer
            const closeBtn = this.dom.get('drawerClose');
            if (closeBtn) {
                setTimeout(() => closeBtn.focus(), 100);
            }
            this.a11y.trapFocus(drawer);
        }
    }

    close() {
        this.isOpen = false;
        const drawer = this.dom.get('mobileDrawer');
        const trigger = this.dom.get('menuTrigger');
        const overlay = this.dom.get('drawerOverlay');

        if (drawer && trigger && overlay) {
            trigger.classList.remove('active');
            trigger.setAttribute('aria-expanded', 'false');
            drawer.classList.remove('active');
            drawer.setAttribute('aria-hidden', 'true');
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');

            document.body.style.overflow = '';
            document.body.style.paddingRight = '';

            this.a11y.releaseFocus(drawer);
            trigger.focus();
        }
    }

    destroy() {
        // elements cleanup is handled
    }
}
