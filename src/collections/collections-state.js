/**
 * MIRA JEWELLERS — COLLECTIONS STATE MANAGER
 * Enterprise reactive state management for Collections & Filtering ecosystem.
 */

export class CollectionsState {
    static instance = null;

    static getInstance() {
        if (!CollectionsState.instance) {
            CollectionsState.instance = new CollectionsState();
        }
        return CollectionsState.instance;
    }

    constructor() {
        this.listeners = new Set();
        
        // Initial state
        this.state = {
            activeCategoryId: 'all',
            searchQuery: '',
            sortBy: 'popular', // 'popular', 'price-low', 'price-high', 'newest'
            filters: {
                minPrice: 0,
                maxPrice: 1000000,
                metal: 'all',
                purity: 'all',
                inStockOnly: false,
                isNewOnly: false
            },
            wishlist: this._loadStorage('mira_wishlist_ids', []),
            recentlyViewed: this._loadStorage('mira_recently_viewed_ids', []),
            quickViewProduct: null,
            gridColumns: 3,
            isLoading: false
        };
    }

    getState() {
        return Object.freeze({ ...this.state });
    }

    updateState(updates) {
        const oldState = { ...this.state };
        this.state = { ...this.state, ...updates };

        // Save persistent values
        if (updates.wishlist) {
            this._saveStorage('mira_wishlist_ids', updates.wishlist);
        }
        if (updates.recentlyViewed) {
            this._saveStorage('mira_recently_viewed_ids', updates.recentlyViewed);
        }

        this._notify(oldState, this.state);
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    // Wishlist Helpers
    toggleWishlist(productId) {
        const current = [...this.state.wishlist];
        const index = current.indexOf(productId);
        let updated;
        if (index > -1) {
            updated = current.filter(id => id !== productId);
        } else {
            updated = [...current, productId];
        }
        this.updateState({ wishlist: updated });
        return updated.includes(productId);
    }

    isWishlisted(productId) {
        return this.state.wishlist.includes(productId);
    }

    // Recently Viewed Helpers
    addRecentlyViewed(productId) {
        const current = [...this.state.recentlyViewed].filter(id => id !== productId);
        const updated = [productId, ...current].slice(0, 8); // Keep last 8
        this.updateState({ recentlyViewed: updated });
    }

    // Filter Reset
    resetFilters() {
        this.updateState({
            filters: {
                minPrice: 0,
                maxPrice: 1000000,
                metal: 'all',
                purity: 'all',
                inStockOnly: false,
                isNewOnly: false
            },
            sortBy: 'popular'
        });
    }

    _notify(oldState, newState) {
        this.listeners.forEach(fn => {
            try {
                fn(newState, oldState);
            } catch (err) {
                console.error('CollectionsState: Listener error', err);
            }
        });
    }

    _loadStorage(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    }

    _saveStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (_) { /* QuotaExceeded fallback */ }
    }
}
