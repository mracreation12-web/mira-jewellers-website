/**
 * MIRA JEWELLERS — NAVIGATION STATE LAYER
 * Manages all states and validates state transitions.
 */

export class NavigationState {
    static instances = new WeakMap();

    static init(root, eventsLayer) {
        if (!root || !eventsLayer) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationState(root, eventsLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, eventsLayer) {
        this.root = root;
        this.eventsLayer = eventsLayer;

        this.state = {
            // Layout & Scroll
            transparency: 'Transparent', // 'Transparent', 'Solid'
            scrollDirection: 'Idle', // 'Idle', 'ScrollingDown', 'ScrollingUp'
            visibility: 'Visible', // 'Visible', 'Hidden', 'Pinned'
            
            // Menus
            search: 'Closed', // 'Open', 'Closed'
            mobileMenu: 'Closed', // 'Open', 'Closed'
            megaMenu: 'Closed', // 'Open', 'Closed'
            overlay: 'Closed', // 'Open', 'Closed'
            
            // System
            isAnimating: false,
            isReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            isDestroyed: false
        };
    }

    getState() {
        return Object.freeze({ ...this.state });
    }

    updateState(updates) {
        if (this.state.isDestroyed) return;

        const oldState = { ...this.state };
        Object.assign(this.state, updates);

        // Emit events based on changes
        if (updates.transparency && updates.transparency !== oldState.transparency) {
            this.eventsLayer.emit(`navigation:${updates.transparency.toLowerCase()}`);
        }

        if (updates.visibility && updates.visibility !== oldState.visibility) {
            if (updates.visibility === 'Visible') this.eventsLayer.emit('navigation:show');
            if (updates.visibility === 'Hidden') this.eventsLayer.emit('navigation:hide');
        }

        if (updates.search && updates.search !== oldState.search) {
            this.eventsLayer.emit(`navigation:search${updates.search}`);
        }

        if (updates.mobileMenu && updates.mobileMenu !== oldState.mobileMenu) {
            this.eventsLayer.emit(`navigation:drawer${updates.mobileMenu}`);
        }

        if (updates.megaMenu && updates.megaMenu !== oldState.megaMenu) {
            this.eventsLayer.emit(`navigation:megaMenu${updates.megaMenu}`);
        }

        // Overlay status syncs with menus
        const anyMenuOpen = this.state.search === 'Open' || this.state.mobileMenu === 'Open' || this.state.megaMenu === 'Open';
        const targetOverlay = anyMenuOpen ? 'Open' : 'Closed';
        if (this.state.overlay !== targetOverlay) {
            this.state.overlay = targetOverlay;
            this.eventsLayer.emit(`navigation:overlay${targetOverlay}`);
        }
    }

    destroy() {
        this.state.isDestroyed = true;
        NavigationState.instances.delete(this.root);
    }
}
