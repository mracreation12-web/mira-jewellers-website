/**
 * MIRA JEWELLERS — PRODUCT VARIANT ENGINE (MODULE 08)
 * Configurable variant manager for metal purity, ring sizes, weight tiers, gemstone colors, and pricing adjustments.
 */

import { ProductPricingEngine } from './product-pricing.js';

export class ProductVariantEngine {
    /**
     * Standard Ring / Bangle / Necklace Size Charts
     */
    static SIZE_CHARTS = Object.freeze({
        RING: ['6 (US)', '7 (US)', '8 (US)', '9 (US)', '10 (US)', '11 (US)'],
        BANGLE: ['2-2 (54mm)', '2-4 (57mm)', '2-6 (60mm)', '2-8 (63mm)', '2-10 (66mm)'],
        NECKLACE: ['16 Inch (Choker)', '18 Inch (Princess)', '20 Inch (Matinee)', '24 Inch (Opera)']
    });

    /**
     * Standard Metals & Purity Tiers
     */
    static METALS = Object.freeze([
        { id: 'gold-24k', name: '24K Yellow Gold', purity: '999 Fine', multiplier: 1.15 },
        { id: 'gold-22k', name: '22K Royal Gold', purity: '916 Hallmarked', multiplier: 1.0 },
        { id: 'gold-18k', name: '18K Fine Gold', purity: '750 Hallmarked', multiplier: 0.85 },
        { id: 'rose-18k', name: '18K Rose Gold', purity: '750 Rose', multiplier: 0.88 },
        { id: 'platinum-950', name: '950 Pure Platinum', purity: 'Pt950', multiplier: 1.30 }
    ]);

    /**
     * Return active variants or generate fallback default options for product.
     * @param {Object} product 
     * @returns {Array<Object>}
     */
    static getAvailableVariants(product) {
        if (!product) return [];

        if (Array.isArray(product.variants) && product.variants.length > 0) {
            return product.variants;
        }

        // Auto-generate standard variants based on metal & size category
        const basePrice = product.sellingPrice || 100000;
        return ProductVariantEngine.METALS.slice(0, 3).map(metal => ({
            id: `${product.id}-${metal.id}`,
            sku: `${product.sku}-${metal.id.toUpperCase()}`,
            label: metal.name,
            metal: metal.name,
            purity: metal.purity,
            size: product.subCategory === 'ring' ? '7 (US)' : '18 Inch',
            price: Math.round(basePrice * metal.multiplier),
            inStock: true,
            weight: product.weight?.gross || 15
        }));
    }

    /**
     * Resolve active variant state for product selection.
     * @param {Object} product 
     * @param {string} variantId 
     * @returns {Object} { product, activeVariant, calculatedPrice, isAvailable }
     */
    static selectVariant(product, variantId) {
        const variants = ProductVariantEngine.getAvailableVariants(product);
        const activeVariant = variants.find(v => v.id === variantId) || variants[0];

        const variantProduct = {
            ...product,
            sellingPrice: activeVariant.price || product.sellingPrice,
            metal: activeVariant.metal || product.metal,
            purity: activeVariant.purity || product.purity,
            sku: activeVariant.sku || product.sku
        };

        const calculatedPrice = ProductPricingEngine.calculatePrice(variantProduct);

        return {
            product: variantProduct,
            activeVariant,
            calculatedPrice,
            isAvailable: Boolean(activeVariant.inStock)
        };
    }
}
