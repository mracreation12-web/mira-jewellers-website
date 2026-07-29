/**
 * MIRA JEWELLERS — PRODUCT FOUNDATION (PHASE 12.1)
 * MODULE 03 — PRODUCT REPOSITORY
 * Asynchronous Data Access Layer abstraction supporting querying, search, filtering, sorting, pagination, and future API/CMS adapters.
 */

import { ProductRegistry } from './product-registry.js';

export class ProductRepository {
    constructor(dataSourceAdapter = null) {
        this.registry = ProductRegistry.getInstance();
        this.adapter = dataSourceAdapter; // Adapter hook for REST / GraphQL / Firebase / Supabase / CMS
        this.cache = new Map();
        this.cacheTTLs = new Map();
        this.defaultTTL = 5 * 60 * 1000; // 5 min TTL
    }

    /**
     * Async fetch all products with optional params { search, filter, sort, page, pageSize }.
     * @param {Object} [params] 
     * @returns {Promise<{ data: Array<Object>, pagination: Object, total: number }>}
     */
    async getAll(params = {}) {
        try {
            const cacheKey = `getAll:${JSON.stringify(params)}`;
            if (this.isCacheValid(cacheKey)) {
                return this.cache.get(cacheKey);
            }

            let products = this.registry.getAll();

            if (this.adapter && typeof this.adapter.getAll === 'function') {
                const remote = await this.adapter.getAll(params);
                if (Array.isArray(remote)) {
                    this.registry.register(remote);
                    products = this.registry.getAll();
                }
            }

            if (params.filter) {
                products = this.filter(products, params.filter);
            }
            if (params.search) {
                products = this.search(params.search, products);
            }
            if (params.sort) {
                products = this.sort(products, params.sort);
            }

            const page = Number(params.page || 1);
            const pageSize = Number(params.pageSize || 20);
            const paginated = this.paginate(products, page, pageSize);

            const result = {
                data: paginated.items,
                pagination: paginated.meta,
                total: products.length
            };

            this.setCache(cacheKey, result);
            return result;
        } catch (error) {
            console.error('[ProductRepository.getAll Error]:', error);
            // Offline / Stale Fallback
            return this.getOfflineFallback(params);
        }
    }

    /**
     * Async get product by ID.
     * @param {string} id 
     * @returns {Promise<Object|null>}
     */
    async getById(id) {
        try {
            let product = this.registry.getById(id);
            if (!product && this.adapter && typeof this.adapter.getById === 'function') {
                const remote = await this.adapter.getById(id);
                if (remote) {
                    product = this.registry.register(remote);
                }
            }
            return product;
        } catch (error) {
            console.error(`[ProductRepository.getById Error for '${id}']`, error);
            return this.registry.getById(id);
        }
    }

    /**
     * Async get product by Slug.
     * @param {string} slug 
     * @returns {Promise<Object|null>}
     */
    async getBySlug(slug) {
        try {
            let product = this.registry.getBySlug(slug);
            if (!product && this.adapter && typeof this.adapter.getBySlug === 'function') {
                const remote = await this.adapter.getBySlug(slug);
                if (remote) {
                    product = this.registry.register(remote);
                }
            }
            return product;
        } catch (error) {
            console.error(`[ProductRepository.getBySlug Error for '${slug}']`, error);
            return this.registry.getBySlug(slug);
        }
    }

    /**
     * Async get products by Category.
     * @param {string} category 
     * @param {Object} [params] 
     * @returns {Promise<{ data: Array<Object>, pagination: Object, total: number }>}
     */
    async getByCategory(category, params = {}) {
        if (!category || category === 'all') {
            return this.getAll(params);
        }
        let products = this.registry.getByCategory(category);
        return this.processQueryResult(products, params);
    }

    /**
     * Async get products by Collection.
     * @param {string} collection 
     * @param {Object} [params] 
     * @returns {Promise<{ data: Array<Object>, pagination: Object, total: number }>}
     */
    async getByCollection(collection, params = {}) {
        if (!collection || collection === 'all') {
            return this.getAll(params);
        }
        let products = this.registry.getByCollection(collection);
        return this.processQueryResult(products, params);
    }

    /**
     * Full-text fuzzy search across product properties.
     * @param {string} query 
     * @param {Array<Object>} [targetSet] 
     * @returns {Array<Object>}
     */
    search(query, targetSet = null) {
        if (!query || typeof query !== 'string' || !query.trim()) {
            return targetSet || this.registry.getAll();
        }

        const q = query.toLowerCase().trim();
        const pool = targetSet || this.registry.getAll();

        return pool.filter(product => {
            const fields = [
                product.title,
                product.subtitle,
                product.description,
                product.shortDescription,
                product.sku,
                product.metal,
                product.purity,
                product.stone,
                product.diamond,
                product.category,
                product.collection,
                product.subcategory,
                ...(product.tags || [])
            ].map(f => String(f || '').toLowerCase());

            return fields.some(field => field.includes(q));
        });
    }

    /**
     * Filter products by multi-attribute criteria.
     * @param {Array<Object>} products 
     * @param {Object} criteria 
     * @returns {Array<Object>}
     */
    filter(products, criteria = {}) {
        const set = Array.isArray(products) ? products : this.registry.getAll();
        if (!criteria || Object.keys(criteria).length === 0) return set;

        return set.filter(p => {
            if (criteria.minPrice !== undefined && p.price < Number(criteria.minPrice)) return false;
            if (criteria.maxPrice !== undefined && p.price > Number(criteria.maxPrice)) return false;
            if (criteria.metal && p.metal.toLowerCase() !== criteria.metal.toLowerCase()) return false;
            if (criteria.category && p.category !== criteria.category && criteria.category !== 'all') return false;
            if (criteria.collection && p.collection !== criteria.collection && criteria.collection !== 'all') return false;
            if (criteria.featured && !p.featured) return false;
            if (criteria.newArrival && !p.newArrival) return false;
            if (criteria.bestSeller && !p.bestSeller) return false;
            if (criteria.limitedEdition && !p.limitedEdition) return false;
            if (criteria.inStockOnly && p.inventory?.stock <= 0) return false;
            if (criteria.minRating !== undefined && p.rating < Number(criteria.minRating)) return false;

            if (criteria.tags && Array.isArray(criteria.tags) && criteria.tags.length > 0) {
                const hasTag = criteria.tags.some(t => p.tags.includes(String(t).toLowerCase()));
                if (!hasTag) return false;
            }

            return true;
        });
    }

    /**
     * Sort products.
     * @param {Array<Object>} products 
     * @param {string} sortOption 
     * @returns {Array<Object>}
     */
    sort(products, sortOption = 'featured') {
        const sorted = [...products];

        switch (sortOption) {
            case 'price-asc':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-desc':
                return sorted.sort((a, b) => b.price - a.price);
            case 'newest':
                return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'bestSeller':
            case 'bestseller':
                return sorted.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
            case 'discount':
                return sorted.sort((a, b) => b.discount - a.discount);
            case 'title-asc':
                return sorted.sort((a, b) => a.title.localeCompare(b.title));
            case 'featured':
            default:
                return sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        }
    }

    /**
     * Paginate product list.
     * @param {Array<Object>} products 
     * @param {number} page 
     * @param {number} pageSize 
     * @returns {Object}
     */
    paginate(products, page = 1, pageSize = 20) {
        const total = products.length;
        const totalPages = Math.ceil(total / pageSize) || 1;
        const currentPage = Math.max(1, Math.min(page, totalPages));
        const startIndex = (currentPage - 1) * pageSize;
        const items = products.slice(startIndex, startIndex + pageSize);

        return {
            items,
            meta: {
                total,
                pageSize,
                currentPage,
                totalPages,
                hasNextPage: currentPage < totalPages,
                hasPreviousPage: currentPage > 1
            }
        };
    }

    /**
     * Cache helper methods.
     * @private
     */
    isCacheValid(key) {
        if (!this.cache.has(key)) return false;
        const exp = this.cacheTTLs.get(key) || 0;
        return Date.now() < exp;
    }

    setCache(key, value, ttlMs = this.defaultTTL) {
        this.cache.set(key, value);
        this.cacheTTLs.set(key, Date.now() + ttlMs);
    }

    clearCache() {
        this.cache.clear();
        this.cacheTTLs.clear();
    }

    getOfflineFallback(params = {}) {
        const fallback = this.registry.getAll();
        return {
            data: fallback.slice(0, Number(params.pageSize || 20)),
            pagination: {
                total: fallback.length,
                pageSize: Number(params.pageSize || 20),
                currentPage: 1,
                totalPages: 1
            },
            isOfflineFallback: true
        };
    }

    /**
     * Helper to process filtering, searching, sorting, and pagination.
     * @private
     */
    processQueryResult(products, params = {}) {
        let result = products;

        if (params.filter) result = this.filter(result, params.filter);
        if (params.search) result = this.search(params.search, result);
        if (params.sort) result = this.sort(result, params.sort);

        const page = Number(params.page || 1);
        const pageSize = Number(params.pageSize || 20);
        const paginated = this.paginate(result, page, pageSize);

        return {
            data: paginated.items,
            pagination: paginated.meta,
            total: result.length
        };
    }
}
