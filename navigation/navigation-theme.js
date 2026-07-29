/**
 * MIRA JEWELLERS — NAVIGATION THEME LAYER
 * Tracks system and document theme preference updates.
 */

export class NavigationTheme {
    static instances = new WeakMap();

    static init(root, eventsLayer) {
        if (!root || !eventsLayer) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationTheme(root, eventsLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, eventsLayer) {
        this.root = root;
        this.eventsLayer = eventsLayer;
        this.currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        
        this._bindEvents();
    }

    _bindEvents() {
        this.observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'data-theme') {
                    const newTheme = document.documentElement.getAttribute('data-theme') || 'light';
                    if (newTheme !== this.currentTheme) {
                        this.currentTheme = newTheme;
                        this.eventsLayer.emit('theme:changed', { theme: newTheme });
                    }
                }
            });
        });

        this.observer.observe(document.documentElement, { attributes: true });
    }

    getTheme() {
        return this.currentTheme;
    }

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
        NavigationTheme.instances.delete(this.root);
    }
}
