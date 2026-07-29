/**
 * MIRA JEWELLERS — PRODUCT METADATA MANAGER (MODULE 11)
 * Enterprise Metadata Manager for SEO, Schema.org JSON-LD structured data, OpenGraph, Twitter Cards, and Analytics tracking payload generation.
 */

import { ProductPricingEngine } from './product-pricing.js';

export class ProductMetadataManager {
    /**
     * Generates Schema.org JSON-LD Structured Data for Google Rich Results.
     * @param {Object} product 
     * @returns {Object} JSON-LD Schema object
     */
    static generateSchemaOrg(product) {
        if (!product) return {};

        const priceInfo = ProductPricingEngine.calculatePrice(product);

        return {
            '@context': 'https://schema.org',
            '@type': 'Product',
            '@id': product.seo?.canonicalUrl || `https://www.mirajewellers.com/product/${product.slug}`,
            'name': product.title,
            'image': [
                product.media?.primary,
                product.media?.secondary,
                ...(product.media?.gallery || [])
            ].filter(Boolean),
            'description': product.description || product.shortDescription,
            'sku': product.sku,
            'mpn': product.id,
            'brand': {
                '@type': 'Brand',
                'name': product.brand || 'Mira Jewellers'
            },
            'material': `${product.metal} (${product.purity})`,
            'offers': {
                '@type': 'Offer',
                'url': product.seo?.canonicalUrl || `https://www.mirajewellers.com/product/${product.slug}`,
                'priceCurrency': priceInfo.currency,
                'price': priceInfo.finalPriceRaw,
                'priceValidUntil': new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                'itemCondition': 'https://schema.org/NewCondition',
                'availability': product.inventory?.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
                'seller': {
                    '@type': 'Organization',
                    'name': 'Mira Jewellers'
                }
            },
            'aggregateRating': {
                '@type': 'AggregateRating',
                'ratingValue': product.rating || 4.9,
                'reviewCount': product.reviewCount || 24,
                'bestRating': '5',
                'worstRating': '1'
            }
        };
    }

    /**
     * Generates BreadcrumbList Schema.org payload.
     * @param {Object} product 
     * @returns {Object}
     */
    static generateBreadcrumbSchema(product) {
        if (!product) return {};

        return {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': [
                {
                    '@type': 'ListItem',
                    'position': 1,
                    'name': 'Home',
                    'item': 'https://www.mirajewellers.com/'
                },
                {
                    '@type': 'ListItem',
                    'position': 2,
                    'name': product.collection ? product.collection.toUpperCase() : 'Collections',
                    'item': `https://www.mirajewellers.com/collections/${product.collection}`
                },
                {
                    '@type': 'ListItem',
                    'position': 3,
                    'name': product.title,
                    'item': product.seo?.canonicalUrl || `https://www.mirajewellers.com/product/${product.slug}`
                }
            ]
        };
    }

    /**
     * Injects or updates Open Graph and SEO Meta tags in the document <head>.
     * @param {Object} product 
     */
    static injectHeadMetaTags(product) {
        if (!product || typeof document === 'undefined') return;

        const title = product.seo?.title || `${product.title} | Mira Jewellers`;
        const description = product.seo?.description || product.shortDescription;
        const image = product.media?.primary;
        const url = product.seo?.canonicalUrl || window.location.href;

        document.title = title;

        ProductMetadataManager.setMetaTag('name', 'description', description);
        ProductMetadataManager.setMetaTag('name', 'keywords', (product.seo?.keywords || []).join(', '));
        ProductMetadataManager.setMetaTag('property', 'og:title', title);
        ProductMetadataManager.setMetaTag('property', 'og:description', description);
        ProductMetadataManager.setMetaTag('property', 'og:image', image);
        ProductMetadataManager.setMetaTag('property', 'og:url', url);
        ProductMetadataManager.setMetaTag('property', 'og:type', 'product');

        ProductMetadataManager.setMetaTag('name', 'twitter:card', 'summary_large_image');
        ProductMetadataManager.setMetaTag('name', 'twitter:title', title);
        ProductMetadataManager.setMetaTag('name', 'twitter:description', description);
        ProductMetadataManager.setMetaTag('name', 'twitter:image', image);

        // Inject JSON-LD
        let schemaScript = document.getElementById('mira-product-schema-jsonld');
        if (!schemaScript) {
            schemaScript = document.createElement('script');
            schemaScript.id = 'mira-product-schema-jsonld';
            schemaScript.type = 'application/ld+json';
            document.head.appendChild(schemaScript);
        }
        schemaScript.textContent = JSON.stringify([
            ProductMetadataManager.generateSchemaOrg(product),
            ProductMetadataManager.generateBreadcrumbSchema(product)
        ], null, 2);
    }

    /**
     * Helper to set meta tags.
     * @private
     */
    static setMetaTag(attrName, attrValue, contentValue) {
        if (!contentValue) return;
        let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
        if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attrName, attrValue);
            document.head.appendChild(el);
        }
        el.setAttribute('content', contentValue);
    }

    /**
     * Generate Analytics event tracking payload for e-commerce tracking (GA4 / Segment).
     * @param {Object} product 
     * @param {string} [listName='Catalog'] 
     * @returns {Object}
     */
    static generateAnalyticsPayload(product, listName = 'Catalog') {
        if (!product) return {};
        const priceInfo = ProductPricingEngine.calculatePrice(product);

        return {
            item_id: product.id,
            item_name: product.title,
            item_sku: product.sku,
            item_brand: product.brand,
            item_category: product.category,
            item_category2: product.subCategory,
            item_list_name: listName,
            price: priceInfo.finalPriceRaw,
            currency: priceInfo.currency,
            quantity: 1,
            metal: product.metal,
            purity: product.purity
        };
    }
}
