/**
 * MIRA JEWELLERS — NAVIGATION DOM LAYER
 * Caches and validates all DOM elements inside the header hierarchy.
 */

export class NavigationDOM {
    static instances = new WeakMap();

    static init(root) {
        if (!root) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationDOM(root);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root) {
        this.root = root;
        this.cache = {};
        this._cacheDOM();
    }

    _cacheDOM() {
        this.cache.header = this.root;
        this.cache.menuTrigger = this.root.querySelector('#menu-trigger');
        this.cache.drawerClose = this.root.querySelector('#drawer-close');
        this.cache.mobileDrawer = this.root.querySelector('#mobile-drawer');
        this.cache.drawerOverlay = this.root.querySelector('#drawer-overlay');
        this.cache.siteNavigation = this.root.querySelector('#site-navigation');
        this.cache.navMenu = this.root.querySelector('.nav-menu');
        this.cache.navLinks = Array.from(this.root.querySelectorAll('.nav-link'));
        this.cache.navItems = Array.from(this.root.querySelectorAll('.nav-item'));
        this.cache.megaMenuPlaceholders = Array.from(this.root.querySelectorAll('.mega-menu-placeholder'));
        this.cache.logoContainer = this.root.querySelector('.logo-container');
        this.cache.navActions = this.root.querySelector('.nav-actions');
        this.cache.searchTrigger = this.root.querySelector('#search-trigger');
        this.cache.searchOverlay = this.root.querySelector('#search-overlay');
        
        // Wishlist, account, cart icons
        this.cache.wishlistBtn = this.root.querySelector('a[href="/wishlist"]');
        this.cache.accountBtn = this.root.querySelector('a[href="/account"]');
        this.cache.cartBtn = this.root.querySelector('a[href="/cart"]');
        this.cache.appointmentCta = this.root.querySelector('.cta-btn');
    }

    validate() {
        if (!this.cache.header) {
            console.error('NavigationDOM: Header element is missing.');
            return false;
        }
        return true;
    }

    get(key) {
        return this.cache[key] || null;
    }

    destroy() {
        this.cache = {};
        NavigationDOM.instances.delete(this.root);
    }
}
