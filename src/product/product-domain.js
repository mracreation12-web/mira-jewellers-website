/**
 * MIRA JEWELLERS — PRODUCT FOUNDATION (PHASE 12.1 MASTER FACADE)
 * Integrates ProductModel (Module 01), ProductRegistry (Module 02), and ProductRepository (Module 03).
 */

import { ProductModel } from './product-model.js';
import { ProductRegistry } from './product-registry.js';
import { ProductRepository } from './product-repository.js';
import { CANONICAL_PRODUCT_FIXTURES } from './product-fixtures.js';

export class ProductDomain {
    static instance = null;

    static init(seedProducts = CANONICAL_PRODUCT_FIXTURES) {
        if (!ProductDomain.instance) {
            ProductDomain.instance = new ProductDomain(seedProducts);
        }
        return ProductDomain.instance;
    }

    static getInstance() {
        if (!ProductDomain.instance) {
            return ProductDomain.init();
        }
        return ProductDomain.instance;
    }

    constructor(seedProducts = CANONICAL_PRODUCT_FIXTURES) {
        this.Model = ProductModel;
        this.Registry = ProductRegistry.getInstance();
        this.Repository = new ProductRepository();

        if (Array.isArray(seedProducts) && seedProducts.length > 0) {
            this.Registry.register(seedProducts);
        }
    }

    async getProducts(params = {}) {
        return this.Repository.getAll(params);
    }

    async getProduct(idOrSlug) {
        let p = await this.Repository.getById(idOrSlug);
        if (!p) {
            p = await this.Repository.getBySlug(idOrSlug);
        }
        return p;
    }
}

export {
    ProductModel,
    ProductRegistry,
    ProductRepository,
    CANONICAL_PRODUCT_FIXTURES
};
