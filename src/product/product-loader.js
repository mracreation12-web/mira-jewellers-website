/**
 * MIRA JEWELLERS — PRODUCT LOADER (MODULE 04)
 * Asynchronous Loading Engine with Caching, Retry Mechanism, Skeleton States, Progressive Loading, and Offline Fallbacks.
 */

import { ProductRepository } from './product-repository.js';
import { ProductRegistry } from './product-registry.js';

export class ProductLoader {
    static instance = null;

    static getInstance() {
        if (!ProductLoader.instance) {
            ProductLoader.instance = new ProductLoader();
        }
        return ProductLoader.instance;
    }

    constructor() {
        this.repository = new ProductRepository();
        this.registry = ProductRegistry.getInstance();
        this.cache = new Map();
        this.cacheTTLs = new Map();
        this.activeRequests = new Map();
        this.observer = null;
        this.defaultTTL = 5 * 60 * 1000; // 5 minutes cache
        this.setupIntersectionObserver();
    }

    /**
     * Load products asynchronously with automatic caching, state handling, and retry capability.
     * @param {Object} queryOptions 
     * @param {Object} config { ttl, forceRefresh, retries }
     * @returns {Promise<Object>}
     */
    async loadProducts(queryOptions = {}, config = {}) {
        const cacheKey = JSON.stringify(queryOptions);
        const forceRefresh = Boolean(config.forceRefresh);
        const retries = config.retries ?? 3;
        const ttl = config.ttl ?? this.defaultTTL;

        // Check Cache
        if (!forceRefresh && this.isCacheValid(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        // Deduplicate in-flight requests
        if (this.activeRequests.has(cacheKey)) {
            return this.activeRequests.get(cacheKey);
        }

        const requestPromise = this.executeWithRetry(
            () => this.repository.getAll(queryOptions),
            retries
        ).then(result => {
            // Save to Cache
            this.cache.set(cacheKey, result);
            this.cacheTTLs.set(cacheKey, Date.now() + ttl);
            this.activeRequests.delete(cacheKey);
            return result;
        }).catch(err => {
            this.activeRequests.delete(cacheKey);
            console.error('[ProductLoader] Fetch Error:', err);

            // Offline Fallback or Cache Stale Return
            if (this.cache.has(cacheKey)) {
                console.warn('[ProductLoader] Returning stale cache fallback.');
                return this.cache.get(cacheKey);
            }

            return this.getOfflineFallbackState(err.message);
        });

        this.activeRequests.set(cacheKey, requestPromise);
        return requestPromise;
    }

    /**
     * Preload product resources (images, details) before user interaction.
     * @param {Array<string>} productIdsOrSlugs 
     */
    async preloadProducts(productIdsOrSlugs) {
        if (!Array.isArray(productIdsOrSlugs)) return;

        productIdsOrSlugs.forEach(idOrSlug => {
            const product = this.registry.findById(idOrSlug) || this.registry.findBySlug(idOrSlug);
            if (product && product.media?.primary) {
                const img = new Image();
                img.src = product.media.primary;
                if (product.media.secondary) {
                    const imgSec = new Image();
                    imgSec.src = product.media.secondary;
                }
            }
        });
    }

    /**
     * Retry execution with exponential backoff.
     * @private
     */
    async executeWithRetry(fn, retriesLeft, delayMs = 300) {
        try {
            return await fn();
        } catch (err) {
            if (retriesLeft <= 1) throw err;
            await new Promise(res => setTimeout(res, delayMs));
            return this.executeWithRetry(fn, retriesLeft - 1, delayMs * 2);
        }
    }

    /**
     * Check if cache entry exists and is fresh.
     * @private
     */
    isCacheValid(cacheKey) {
        if (!this.cache.has(cacheKey)) return false;
        const expireTime = this.cacheTTLs.get(cacheKey) || 0;
        return Date.now() < expireTime;
    }

    /**
     * Returns fallback state for offline / failed connections.
     * @private
     */
    getOfflineFallbackState(errorMessage) {
        const cachedAll = this.registry.getAll();
        return {
            data: cachedAll.slice(0, 10),
            pagination: {
                total: cachedAll.length,
                pageSize: 10,
                currentPage: 1,
                totalPages: 1
            },
            isOfflineFallback: true,
            error: errorMessage
        };
    }

    /**
     * Renders luxury skeleton HTML state for product cards.
     * @param {number} count 
     * @returns {string} HTML string of cards
     */
    renderSkeletonCards(count = 4) {
        return Array.from({ length: count }).map(() => `
            <article class="mira-product-card mira-product-card--skeleton" aria-busy="true" aria-label="Loading product details">
                <div class="mira-product-card__media-wrap skeleton-pulse"></div>
                <div class="mira-product-card__body">
                    <div class="skeleton-line skeleton-line--short skeleton-pulse"></div>
                    <div class="skeleton-line skeleton-line--title skeleton-pulse"></div>
                    <div class="skeleton-line skeleton-line--price skeleton-pulse"></div>
                </div>
            </article>
        `).join('');
    }

    /**
     * Renders clean empty state when no products match filters or search.
     * @param {string} [customMessage] 
     * @returns {string} HTML string
     */
    renderEmptyState(customMessage = 'No fine jewellery pieces found matching your refined criteria.') {
        return `
            <div class="mira-product-empty-state" role="status">
                <div class="mira-product-empty-state__icon">
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                </div>
                <h3 class="mira-product-empty-state__title">Masterpiece Not Found</h3>
                <p class="mira-product-empty-state__text">${customMessage}</p>
                <button class="mira-btn mira-btn--outline" data-action="reset-filters">Reset Filters</button>
            </div>
        `;
    }

    /**
     * Setup Lazy Image Observer.
     * @private
     */
    setupIntersectionObserver() {
        if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

        this.observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const dataSrc = img.getAttribute('data-src');
                    if (dataSrc) {
                        img.src = dataSrc;
                        img.removeAttribute('data-src');
                        img.classList.add('is-loaded');
                    }
                    obs.unobserve(img);
                }
            });
        }, {
            rootMargin: '200px 0px',
            threshold: 0.01
        });
    }

    /**
     * Attach lazy loading observer to DOM element.
     * @param {HTMLElement} imgElement 
     */
    observeLazyImage(imgElement) {
        if (this.observer && imgElement) {
            this.observer.observe(imgElement);
        }
    }
}
