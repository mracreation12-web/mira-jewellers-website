/**
 * MIRA JEWELLERS — PRODUCT BADGE SYSTEM (MODULE 06)
 * Configuration-driven dynamic badge generation engine for enterprise luxury jewelry products.
 */

export class ProductBadgeSystem {
    /**
     * Badge Registry Configuration
     */
    static BADGE_CONFIG = Object.freeze({
        NEW: {
            id: 'new',
            label: 'New Arrival',
            cssClass: 'mira-badge--new',
            priority: 1,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>`
        },
        BESTSELLER: {
            id: 'bestseller',
            label: 'Best Seller',
            cssClass: 'mira-badge--bestseller',
            priority: 2,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`
        },
        TRENDING: {
            id: 'trending',
            label: 'Trending',
            cssClass: 'mira-badge--trending',
            priority: 3,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`
        },
        EXCLUSIVE: {
            id: 'exclusive',
            label: 'Exclusive Creation',
            cssClass: 'mira-badge--exclusive',
            priority: 4,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9 12 2"/></svg>`
        },
        LIMITED_EDITION: {
            id: 'limitedEdition',
            label: 'Limited Edition',
            cssClass: 'mira-badge--limited',
            priority: 5,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
        },
        PREMIUM: {
            id: 'premium',
            label: 'Royal Solitaire',
            cssClass: 'mira-badge--premium',
            priority: 6,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><polygon points="6 2 18 2 22 8 12 22 2 8 6 2"/></svg>`
        },
        HANDCRAFTED: {
            id: 'handcrafted',
            label: 'Handcrafted Heritage',
            cssClass: 'mira-badge--handcrafted',
            priority: 7,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
        },
        WEDDING: {
            id: 'wedding',
            label: 'Bridal Heirloom',
            cssClass: 'mira-badge--wedding',
            priority: 8,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
        },
        BIS_HALLMARKED: {
            id: 'bis',
            label: '100% BIS Hallmarked',
            cssClass: 'mira-badge--hallmarked',
            priority: 9,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`
        },
        CERTIFIED_DIAMOND: {
            id: 'certifiedDiamond',
            label: 'IGI/GIA Certified',
            cssClass: 'mira-badge--certified',
            priority: 10,
            icon: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`
        }
    });

    /**
     * Resolves all applicable badges for a product object, sorted by priority.
     * @param {Object} product 
     * @param {number} [maxBadges=2] Limit of rendered badges for clean aesthetic
     * @returns {Array<Object>} List of badge objects
     */
    static getBadgesForProduct(product, maxBadges = 2) {
        if (!product) return [];
        const badges = [];

        if (product.bestseller) badges.push(ProductBadgeSystem.BADGE_CONFIG.BESTSELLER);
        if (product.newArrival) badges.push(ProductBadgeSystem.BADGE_CONFIG.NEW);
        if (product.limitedEdition) badges.push(ProductBadgeSystem.BADGE_CONFIG.LIMITED_EDITION);
        if (product.featured) badges.push(ProductBadgeSystem.BADGE_CONFIG.EXCLUSIVE);
        if (product.category === 'bridal' || product.collection === 'bridal') badges.push(ProductBadgeSystem.BADGE_CONFIG.WEDDING);
        if (product.metal?.toLowerCase().includes('solitaire') || product.diamond?.toLowerCase().includes('solitaire')) {
            badges.push(ProductBadgeSystem.BADGE_CONFIG.PREMIUM);
        }
        if (product.certification?.toLowerCase().includes('bis')) badges.push(ProductBadgeSystem.BADGE_CONFIG.BIS_HALLMARKED);
        if (product.certification?.toLowerCase().includes('igi') || product.certification?.toLowerCase().includes('gia')) {
            badges.push(ProductBadgeSystem.BADGE_CONFIG.CERTIFIED_DIAMOND);
        }

        // Sort by Priority order
        const sorted = badges.sort((a, b) => a.priority - b.priority);
        return sorted.slice(0, maxBadges);
    }

    /**
     * Renders badge container HTML.
     * @param {Object} product 
     * @param {number} [maxBadges=2] 
     * @returns {string} HTML markup
     */
    static renderBadgeMarkup(product, maxBadges = 2) {
        const activeBadges = ProductBadgeSystem.getBadgesForProduct(product, maxBadges);
        if (!activeBadges || activeBadges.length === 0) return '';

        const badgeHtmls = activeBadges.map(badge => `
            <span class="mira-badge ${badge.cssClass}" title="${badge.label}">
                <span class="mira-badge__icon" aria-hidden="true">${badge.icon}</span>
                <span class="mira-badge__text">${badge.label}</span>
            </span>
        `).join('');

        return `<div class="mira-badge-container" aria-label="Product Highlights">${badgeHtmls}</div>`;
    }
}
