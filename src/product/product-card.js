/**
 * MIRA JEWELLERS — PRODUCT CARD COMPONENT (MODULE 05)
 * Enterprise Reusable Product Card UI Component.
 * Supports GPU-accelerated luxury hover effects, secondary image flip, Wishlist, Quick View, Compare, Dynamic Badges, Pricing Engine integration, and WCAG AA accessibility.
 */

import { ProductPricingEngine } from './product-pricing.js';
import { ProductBadgeSystem } from './product-badge.js';
import { ProductMediaManager } from './product-media.js';
import { ProductInventoryManager } from './product-inventory.js';

export class ProductCardComponent {
    /**
     * Renders complete Product Card HTML markup.
     * @param {Object} product Canonical product object from repository
     * @param {Object} [options] Rendering options { isWishlisted, isCompared, maxBadges, currency }
     * @returns {string} HTML string
     */
    static render(product, options = {}) {
        if (!product) return '';

        const media = ProductMediaManager.resolveMedia(product);
        const pricing = ProductPricingEngine.calculatePrice(product, { targetCurrency: options.currency });
        const badgesHtml = ProductBadgeSystem.renderBadgeMarkup(product, options.maxBadges || 2);
        const inventory = ProductInventoryManager.getInventoryStatus(product);

        const isWishlisted = Boolean(options.isWishlisted);
        const isCompared = Boolean(options.isCompared);

        const primaryImgMarkup = ProductMediaManager.renderPictureMarkup(media.primary, product.title, {
            classNames: 'mira-product-card__img mira-product-card__img--primary',
            lazy: true
        });

        const secondaryImgMarkup = media.secondary && media.secondary !== media.primary
            ? ProductMediaManager.renderPictureMarkup(media.secondary, `${product.title} Alternate Angle`, {
                classNames: 'mira-product-card__img mira-product-card__img--secondary',
                lazy: true
            })
            : '';

        const starRatingHtml = ProductCardComponent.renderStarRating(product.rating, product.reviewCount);

        return `
            <article 
                class="mira-product-card" 
                data-product-id="${product.id}" 
                data-product-slug="${product.slug}"
                data-product-sku="${product.sku}"
                data-category="${product.category}"
                data-collection="${product.collection}"
                tabindex="0"
                aria-label="${escapeHtml(product.title)} - ${pricing.formatted.finalPrice}"
            >
                <!-- Card Header Badges & Actions -->
                <div class="mira-product-card__header">
                    ${badgesHtml}
                    <div class="mira-product-card__actions">
                        <button 
                            type="button"
                            class="mira-card-action-btn mira-card-action-btn--wishlist ${isWishlisted ? 'is-active' : ''}" 
                            data-action="wishlist" 
                            data-product-id="${product.id}"
                            aria-label="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}"
                            title="${isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}"
                        >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </svg>
                        </button>
                        <button 
                            type="button"
                            class="mira-card-action-btn mira-card-action-btn--compare ${isCompared ? 'is-active' : ''}" 
                            data-action="compare" 
                            data-product-id="${product.id}"
                            aria-label="Compare Product"
                            title="Compare Product"
                        >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                <polyline points="15 3 21 3 21 9"></polyline>
                                <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Card Media Container with GPU Luxury Hover -->
                <div class="mira-product-card__media-wrap">
                    <a href="/product/${product.slug}" class="mira-product-card__media-link" tabIndex="-1" aria-hidden="true">
                        ${primaryImgMarkup}
                        ${secondaryImgMarkup}
                    </a>
                    
                    <!-- Quick View Overlay Action -->
                    <div class="mira-product-card__quickview-overlay">
                        <button 
                            type="button" 
                            class="mira-btn mira-btn--glass mira-btn--sm" 
                            data-action="quickview" 
                            data-product-id="${product.id}"
                        >
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                            <span>Quick View</span>
                        </button>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="mira-product-card__body">
                    <div class="mira-product-card__meta-top">
                        <span class="mira-product-card__sub">${escapeHtml(product.metal)} • ${escapeHtml(product.purity)}</span>
                        ${starRatingHtml}
                    </div>

                    <h3 class="mira-product-card__title">
                        <a href="/product/${product.slug}" class="mira-product-card__title-link">
                            ${escapeHtml(product.title)}
                        </a>
                    </h3>

                    <!-- Pricing Section -->
                    <div class="mira-product-card__pricing">
                        <span class="mira-product-card__price mira-product-card__price--final">
                            ${pricing.formatted.finalPrice}
                        </span>
                        ${pricing.hasDiscount ? `
                            <span class="mira-product-card__price mira-product-card__price--mrp">
                                ${pricing.formatted.mrp}
                            </span>
                            <span class="mira-product-card__discount-tag">
                                ${pricing.formatted.discountTag}
                            </span>
                        ` : ''}
                    </div>

                    <!-- Inventory Warning or Subtle Tag -->
                    <div class="mira-product-card__inventory-note" data-state="${inventory.state}">
                        <span class="mira-inventory-dot"></span>
                        <span class="mira-inventory-text">${inventory.badgeText}</span>
                    </div>

                    <!-- Card CTA Footer -->
                    <div class="mira-product-card__footer">
                        <button 
                            type="button" 
                            class="mira-btn mira-btn--luxury-cta" 
                            data-action="add-to-bag" 
                            data-product-id="${product.id}"
                            ${!inventory.isPurchaseable ? 'disabled' : ''}
                        >
                            <span>${inventory.isPurchaseable ? (inventory.state === 'PREORDER' ? 'Reserve Pre-Order' : 'Add to Shopping Bag') : 'Sold Out'}</span>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    /**
     * Renders SVG Star rating widget.
     * @private
     */
    static renderStarRating(rating = 5.0, count = 0) {
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 >= 0.5;

        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                starsHtml += `<svg viewBox="0 0 24 24" class="star star--full"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
            } else if (i === fullStars + 1 && hasHalf) {
                starsHtml += `<svg viewBox="0 0 24 24" class="star star--half"><path d="M12 2v15.27s3.18 1.91 6.18 3.73l-1.64-7.03L22 9.24l-7.19-.61L12 2z"/></svg>`;
            } else {
                starsHtml += `<svg viewBox="0 0 24 24" class="star star--empty"><path d="M22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>`;
            }
        }

        return `
            <div class="mira-rating-widget" aria-label="Rated ${rating} out of 5 stars from ${count} reviews">
                <div class="mira-rating-stars">${starsHtml}</div>
                ${count > 0 ? `<span class="mira-rating-count">(${count})</span>` : ''}
            </div>
        `;
    }
}

function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
