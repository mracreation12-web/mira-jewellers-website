/**
 * MIRA JEWELLERS — PRODUCT FOUNDATION (PHASE 12.1)
 * MODULE 02 — PRODUCT REGISTRY
 * Centralized, indexed data store for all Product entities.
 */

import { ProductModel } from './product-model.js';

export class ProductRegistry {
    static instance = null;

    /**
     * Singleton Accessor
     */
    static getInstance() {
        if (!ProductRegistry.instance) {
            ProductRegistry.instance = new ProductRegistry();
        }
        return ProductRegistry.instance;
    }

    constructor() {
        this.productsById = new Map();
        this.productsBySlug = new Map();
        this.productsBySku = new Map();
        this.productsByCategory = new Map();
        this.productsByCollection = new Map();
        this.productsByTag = new Map();
    }

    /**
     * Register a product or array of products into the registry.
     * @param {Object|Array<Object>} productInput 
     * @returns {ProductModel|Array<ProductModel>}
     */
    register(productInput) {
        if (Array.isArray(productInput)) {
            return productInput.map(item => this.registerSingle(item));
        }
        return this.registerSingle(productInput);
    }

    /**
     * Alias for register.
     */
    registerProduct(productInput) {
        return this.register(productInput);
    }

    /**
     * Private helper to register a single product.
     * @private
     */
    registerSingle(raw) {
        const product = raw instanceof ProductModel ? raw : ProductModel.create(raw);
        this.indexProduct(product);
        return product;
    }

    /**
     * Internal indexing engine across all lookup maps.
     * @private
     */
    indexProduct(product) {
        this.productsById.set(product.id, product);
        this.productsBySlug.set(product.slug, product);
        this.productsBySku.set(product.sku, product);

        // Category Index
        if (!this.productsByCategory.has(product.category)) {
            this.productsByCategory.set(product.category, new Set());
        }
        this.productsByCategory.get(product.category).add(product.id);

        // Collection Index
        if (!this.productsByCollection.has(product.collection)) {
            this.productsByCollection.set(product.collection, new Set());
        }
        this.productsByCollection.get(product.collection).add(product.id);

        // Tag Index
        if (Array.isArray(product.tags)) {
            product.tags.forEach(tag => {
                const normTag = tag.toLowerCase().trim();
                if (!this.productsByTag.has(normTag)) {
                    this.productsByTag.set(normTag, new Set());
                }
                this.productsByTag.get(normTag).add(product.id);
            });
        }
    }

    /**
     * Update an existing product in the registry.
     * @param {string} id 
     * @param {Object} partialData 
     * @returns {ProductModel}
     */
    update(id, partialData) {
        const existing = this.getById(id);
        if (!existing) {
            throw new Error(`[ProductRegistry] Product with ID '${id}' not found for update.`);
        }
        this.delete(id);
        const updated = ProductModel.create({
            ...existing,
            ...partialData,
            updatedAt: new Date().toISOString()
        });
        this.indexProduct(updated);
        return updated;
    }

    /**
     * Alias for update.
     */
    updateProduct(id, partialData) {
        return this.update(id, partialData);
    }

    /**
     * Delete a product from the registry.
     * @param {string} id 
     * @returns {boolean}
     */
    delete(id) {
        const product = this.getById(id);
        if (!product) return false;

        this.productsById.delete(product.id);
        this.productsBySlug.delete(product.slug);
        this.productsBySku.delete(product.sku);

        if (this.productsByCategory.has(product.category)) {
            this.productsByCategory.get(product.category).delete(product.id);
        }
        if (this.productsByCollection.has(product.collection)) {
            this.productsByCollection.get(product.collection).delete(product.id);
        }
        if (Array.isArray(product.tags)) {
            product.tags.forEach(tag => {
                const normTag = tag.toLowerCase().trim();
                if (this.productsByTag.has(normTag)) {
                    this.productsByTag.get(normTag).delete(product.id);
                }
            });
        }

        return true;
    }

    /**
     * Alias for delete.
     */
    deleteProduct(id) {
        return this.delete(id);
    }

    /**
     * Clear all products from registry.
     */
    clear() {
        this.productsById.clear();
        this.productsBySlug.clear();
        this.productsBySku.clear();
        this.productsByCategory.clear();
        this.productsByCollection.clear();
        this.productsByTag.clear();
    }

    // --- Lookup Public APIs ---

    getAll() {
        return Array.from(this.productsById.values());
    }

    getById(id) {
        return this.productsById.get(String(id)) || null;
    }

    getBySlug(slug) {
        return this.productsBySlug.get(String(slug)) || null;
    }

    getBySku(sku) {
        return this.productsBySku.get(String(sku)) || null;
    }

    getByCategory(category) {
        const ids = this.productsByCategory.get(String(category));
        if (!ids) return [];
        return Array.from(ids).map(id => this.getById(id)).filter(Boolean);
    }

    getByCollection(collection) {
        const ids = this.productsByCollection.get(String(collection));
        if (!ids) return [];
        return Array.from(ids).map(id => this.getById(id)).filter(Boolean);
    }

    getByTag(tag) {
        const normTag = String(tag).toLowerCase().trim();
        const ids = this.productsByTag.get(normTag);
        if (!ids) return [];
        return Array.from(ids).map(id => this.getById(id)).filter(Boolean);
    }

    getFeatured() {
        return this.getAll().filter(p => p.featured);
    }

    getNewArrivals() {
        return this.getAll().filter(p => p.newArrival);
    }

    getBestSellers() {
        return this.getAll().filter(p => p.bestSeller);
    }
}
