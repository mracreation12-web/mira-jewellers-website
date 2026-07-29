/**
 * MIRA JEWELLERS — NAVIGATION SEARCH MODULE
 * Handles the search overlay, suggestions, and keyboard interactions.
 */

import { Utils } from './navigation-utilities.js';

export class NavigationSearch {
    static init(root, domLayer, eventsLayer, a11yLayer) {
        return new NavigationSearch(root, domLayer, eventsLayer, a11yLayer);
    }

    constructor(root, domLayer, eventsLayer, a11yLayer) {
        this.root = root;
        this.dom = domLayer;
        this.eventsLayer = eventsLayer;
        this.a11y = a11yLayer;
        this.isOpen = false;
        
        this._injectSearchOverlay();
        this._bindEvents();
    }

    _injectSearchOverlay() {
        const overlay = this.dom.get('searchOverlay');
        if (!overlay) return;

        overlay.innerHTML = `
            <div class="search-container">
                <div class="search-header">
                    <div class="search-input-wrapper">
                        <svg class="search-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        <input type="text" id="search-input" class="search-input" placeholder="SEARCH PREMIUM COLLECTIONS..." aria-label="Search catalog" autocomplete="off" />
                        <button id="search-clear" class="search-clear-btn" aria-label="Clear search input" style="display: none;">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <button id="search-close-btn" class="search-close-btn" aria-label="Close search overlay">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="search-results-panel">
                    <div class="search-suggestions-col">
                        <div class="search-section">
                            <h3 class="search-section-title">Popular Categories</h3>
                            <ul class="search-list" role="list">
                                <li><a href="/bridal-jewellery" class="search-list-link">Bridal Sets</a></li>
                                <li><a href="/gold-fine-jewellery" class="search-list-link">24K Hallmarked Gold</a></li>
                                <li><a href="/collections" class="search-list-link">Heritage Collection</a></li>
                                <li><a href="/solitaires" class="search-list-link">Diamond Solitaires</a></li>
                            </ul>
                        </div>
                        <div class="search-section">
                            <h3 class="search-section-title">Recent Searches</h3>
                            <ul id="recent-searches-list" class="search-list" role="list">
                                <li><a href="#" class="search-list-link search-recent-item">Gold Bangles</a></li>
                                <li><a href="#" class="search-list-link search-recent-item">Diamond Rings</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="search-featured-col">
                        <h3 class="search-section-title">Featured Creations</h3>
                        <div class="search-featured-grid">
                            <a href="/products/heritage-necklace" class="search-featured-card">
                                <div class="featured-card-img-placeholder"></div>
                                <div class="featured-card-info">
                                    <span class="featured-card-title">Royal Heritage Necklace</span>
                                    <span class="featured-card-price">24K Antique Gold</span>
                                </div>
                            </a>
                            <a href="/products/solitaire-ring" class="search-featured-card">
                                <div class="featured-card-img-placeholder"></div>
                                <div class="featured-card-info">
                                    <span class="featured-card-title">Imperial Solitaire Ring</span>
                                    <span class="featured-card-price">Premium Diamond</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    _bindEvents() {
        const trigger = this.dom.get('searchTrigger');
        const overlay = this.dom.get('searchOverlay');
        if (!trigger || !overlay) return;

        // Open search on trigger click
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            this.eventsLayer.emit('navigation:requestSearchOpen');
        });

        // Close search on close btn click
        const closeBtn = overlay.querySelector('#search-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.eventsLayer.emit('navigation:requestSearchClose');
            });
        }

        // Search Input changes (show/hide clear button)
        const searchInput = overlay.querySelector('#search-input');
        const clearBtn = overlay.querySelector('#search-clear');
        if (searchInput && clearBtn) {
            searchInput.addEventListener('input', () => {
                clearBtn.style.display = searchInput.value ? 'block' : 'none';
            });
            clearBtn.addEventListener('click', () => {
                searchInput.value = '';
                clearBtn.style.display = 'none';
                searchInput.focus();
            });
        }

        // Listen for global Escape key pressed
        this.eventsLayer.subscribe('navigation:escapePressed', () => {
            if (this.isOpen) {
                this.eventsLayer.emit('navigation:requestSearchClose');
            }
        });
    }

    open() {
        this.isOpen = true;
        const overlay = this.dom.get('searchOverlay');
        const trigger = this.dom.get('searchTrigger');
        if (overlay) {
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            if (trigger) trigger.setAttribute('aria-expanded', 'true');
            
            // Trap focus and focus input
            const input = overlay.querySelector('#search-input');
            if (input) {
                setTimeout(() => input.focus(), 100);
            }
            this.a11y.trapFocus(overlay);
        }
    }

    close() {
        this.isOpen = false;
        const overlay = this.dom.get('searchOverlay');
        const trigger = this.dom.get('searchTrigger');
        if (overlay) {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
            this.a11y.releaseFocus(overlay);
            if (trigger) trigger.focus();
        }
    }

    destroy() {
        // Elements created dynamically, will be cleared by DOM destroy
    }
}
