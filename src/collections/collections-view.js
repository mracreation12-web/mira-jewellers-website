/**
 * MIRA JEWELLERS — COLLECTIONS TEMPLATE VIEW RENDERER (PHASE 4 FINAL)
 * High-performance, accessible, magazine-grade HTML generator.
 * Fully integrated with Product Domain System (Phase 12 / 12.1).
 */

import { ProductCardComponent } from '../product/product-card.js';
import { ProductPricingEngine } from '../product/product-pricing.js';
import { ProductBadgeSystem } from '../product/product-badge.js';

export class CollectionsView {
    
    /**
     * Renders the master Editorial Collections Landing Page (/collections).
     */
    static renderLanding(config, categories, products, state) {
        const featuredCategories = categories.filter(c => config.landing.featuredIds.includes(c.id));

        return `
            <div class="collections-landing-wrapper" data-component="collections-landing" data-theme="dark">
                
                <!-- BREADCRUMB NAV -->
                <div class="container">
                    <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                        <ol class="breadcrumb-list" role="list">
                            <li><a href="/" class="breadcrumb-link">Home</a></li>
                            <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                            <li><span class="breadcrumb-current" aria-current="page">Collections</span></li>
                        </ol>
                    </nav>
                </div>

                <!-- 1. EDITORIAL COLLECTION HERO -->
                <section class="collections-hero-editorial" aria-labelledby="collections-hero-heading" data-motion="hero-reveal">
                    <div class="collections-hero-editorial__bg-gradient" aria-hidden="true"></div>
                    <div class="container">
                        <div class="collections-hero-grid">
                            <div class="collections-hero-content">
                                <span class="collections-hero-tag">${config.landing.heroTag}</span>
                                <h1 id="collections-hero-heading" class="collections-hero-title">${config.landing.title}</h1>
                                <div class="collections-gold-line" aria-hidden="true"></div>
                                <p class="collections-hero-subtitle">${config.landing.heroDescription}</p>
                                <div class="collections-hero-actions">
                                    <a href="/collections/bridal" class="collections-btn collections-btn-gold" data-action="cta-bridal">
                                        <span>Explore Bridal Heritage</span>
                                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                                    </a>
                                    <a href="/collections/gold" class="collections-btn collections-btn-outline" data-action="cta-gold">
                                        <span>Discover Royal Gold</span>
                                    </a>
                                </div>
                            </div>
                            <div class="collections-hero-visual-frame" data-motion="card-lift">
                                <div class="collections-visual-inner">
                                    <picture>
                                        <source srcset="src/assets/collections/royal-gold.jpg" media="(min-width: 768px)">
                                        <img src="src/assets/collections/royal-gold.jpg" alt="Mira Jewellers Fine Gold Collection" class="collections-hero-img" loading="eager" fetchpriority="high" decoding="async">
                                    </picture>
                                    <div class="collections-visual-badge">
                                        <span class="badge-num">100%</span>
                                        <span class="badge-lbl">BIS HALLMARKED</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Animated Scroll Indicator -->
                        <div class="collections-scroll-indicator" aria-hidden="true" data-action="scroll-indicator">
                            <span class="scroll-text">DISCOVER MORE</span>
                            <div class="scroll-arrow-wrap">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 2. FEATURED COLLECTIONS SHOWCASE -->
                <section class="collections-showcase-section" aria-labelledby="featured-showcase-heading" data-motion="section-reveal">
                    <div class="container">
                        <div class="collections-section-header text-center">
                            <span class="collections-section-kicker">CURATED SELECTIONS</span>
                            <h2 id="featured-showcase-heading" class="collections-section-title">THE HERITAGE CATEGORIES</h2>
                            <div class="collections-gold-line center" aria-hidden="true"></div>
                        </div>
                        
                        <div class="collections-editorial-grid">
                            ${featuredCategories.map((cat, idx) => `
                                <article class="collections-card-editorial ${idx % 3 === 0 ? 'card-large' : ''}" data-collection-id="${cat.id}" data-motion="card-reveal">
                                    <div class="card-image-wrapper">
                                        <img src="${cat.heroImage}" alt="${cat.title}" class="card-img-primary" loading="lazy" decoding="async">
                                        <div class="card-overlay-gradient" aria-hidden="true"></div>
                                        <span class="card-badge">${cat.badge}</span>
                                    </div>
                                    <div class="card-content">
                                        <h3 class="card-title">${cat.title.toUpperCase()}</h3>
                                        <p class="card-tagline">${cat.tagline}</p>
                                        <a href="${cat.route}" class="collections-card-link" aria-label="Explore ${cat.title}">
                                            <span>Explore Collection</span>
                                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
                                        </a>
                                    </div>
                                </article>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- 3. CATEGORY STORY / CRAFTSMANSHIP STORY -->
                <section class="collections-heritage-story" aria-labelledby="heritage-story-heading" data-motion="section-reveal">
                    <div class="container">
                        <div class="heritage-story-layout">
                            <div class="heritage-story-image" data-motion="image-reveal">
                                <img src="src/assets/collections/the-bridal-heritage.jpg" alt="Master Craftsman sculpturing 24K Gold" loading="lazy" decoding="async">
                                <div class="story-image-overlay" aria-hidden="true"></div>
                            </div>
                            <div class="heritage-story-content" data-motion="text-reveal">
                                <span class="story-kicker">CRAFTSMANSHIP & HERITAGE</span>
                                <h2 id="heritage-story-heading">Sculpted by Master Artisans Since 1985</h2>
                                <div class="collections-gold-line" aria-hidden="true"></div>
                                <p class="story-lead">Every creation at Mira Jewellers represents over 120 hours of manual carving, filigree soldering, and precision gemstone setting.</p>
                                <p class="story-body">We source 100% conflict-free natural stones and 24K pure gold bullion to craft heirlooms that withstand the passage of time.</p>

                                <blockquote class="story-quote-block">
                                    <p>&ldquo;Purity is not merely a specification; it is our family vow to every patron.&rdquo;</p>
                                </blockquote>

                                <div class="heritage-stats-row">
                                    <div class="stat-item">
                                        <span class="stat-value">100%</span>
                                        <span class="stat-label">BIS Purity Guaranteed</span>
                                    </div>
                                    <div class="stat-item">
                                        <span class="stat-value">40+</span>
                                        <span class="stat-label">Years of Mastery</span>
                                    </div>
                                    <div class="stat-item">
                                        <span class="stat-value">50,000+</span>
                                        <span class="stat-label">Patron Families</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 4. ALL CATEGORIES DIRECTORY -->
                <section class="collections-directory-section" aria-labelledby="directory-heading" data-motion="section-reveal">
                    <div class="container">
                        <div class="collections-section-header">
                            <span class="collections-section-kicker">EXPLORE ALL DEPARTMENTS</span>
                            <h2 id="directory-heading" class="collections-section-title">THE COMPLETE CATALOG</h2>
                            <div class="collections-gold-line" aria-hidden="true"></div>
                        </div>

                        <div class="collections-directory-grid">
                            ${categories.map(cat => `
                                <a href="${cat.route}" class="directory-chip">
                                    <span class="chip-title">${cat.title}</span>
                                    <span class="chip-arrow" aria-hidden="true">&rarr;</span>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- 5. LUXURY CTA -->
                ${CollectionsView.renderLuxuryCta()}
            </div>
        `;
    }

    /**
     * Renders an individual Collection Category Page (e.g. /collections/bridal, /collections/gold).
     */
    static renderCategoryPage(category, filteredProducts, categories, state) {
        const isWishlisted = (id) => state.wishlist.includes(id);

        // Calculate Active Filter Chips
        const activeChips = [];
        if (state.filters.metal && state.filters.metal !== 'all') activeChips.push({ key: 'metal', label: `Metal: ${state.filters.metal}` });
        if (state.filters.stone && state.filters.stone !== 'all') activeChips.push({ key: 'stone', label: `Stone: ${state.filters.stone}` });
        if (state.filters.purity && state.filters.purity !== 'all') activeChips.push({ key: 'purity', label: `Purity: ${state.filters.purity}` });
        if (state.filters.priceRange && state.filters.priceRange !== 'all') activeChips.push({ key: 'priceRange', label: `Price: ${state.filters.priceRange}` });

        return `
            <div class="collection-page-wrapper" data-component="category-page" data-category-id="${category.id}">
                
                <!-- BREADCRUMB NAV -->
                <div class="container">
                    <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                        <ol class="breadcrumb-list" role="list">
                            <li><a href="/" class="breadcrumb-link">Home</a></li>
                            <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                            <li><a href="/collections" class="breadcrumb-link">Collections</a></li>
                            <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                            <li><span class="breadcrumb-current" aria-current="page">${category.title}</span></li>
                        </ol>
                    </nav>
                </div>

                <!-- 1. EDITORIAL HERO FOR CATEGORY -->
                <section class="category-editorial-hero" aria-labelledby="category-hero-title" data-motion="hero-reveal">
                    <div class="category-hero-bg-overlay" style="background-image: url('${category.heroImage}');" aria-hidden="true"></div>
                    <div class="container">
                        <div class="category-hero-inner">
                            <span class="category-hero-badge">${category.badge}</span>
                            <h1 id="category-hero-title" class="category-hero-title">${category.title.toUpperCase()}</h1>
                            <div class="collections-gold-line center" aria-hidden="true"></div>
                            <p class="category-hero-lead">${category.heroDescription}</p>
                        </div>
                    </div>
                </section>

                <!-- 2. STORY & FEATURED BANNER -->
                <section class="category-story-section" data-motion="section-reveal">
                    <div class="container">
                        <div class="category-story-grid">
                            <div class="category-story-text">
                                <span class="story-kicker">CURATED STORY</span>
                                <h3>${category.story.heading}</h3>
                                <p>${category.story.text}</p>
                                <blockquote class="category-quote">&ldquo;${category.story.quote}&rdquo;</blockquote>
                            </div>
                            <div class="category-banner-card" data-motion="card-lift">
                                <div class="banner-card-img" style="background-image: url('${category.heroImage}');">
                                    <div class="banner-card-overlay" aria-hidden="true"></div>
                                </div>
                                <div class="banner-card-content">
                                    <span class="banner-kicker">SPOTLIGHT CREATION</span>
                                    <h4>${category.banner.title}</h4>
                                    <p>${category.banner.subtitle}</p>
                                    <a href="/book-appointment" class="collections-btn collections-btn-gold sm">${category.banner.cta}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 3. CATEGORY NAVIGATION PILLS -->
                <section class="category-nav-pills-section" aria-label="Collection Categories">
                    <div class="container">
                        <div class="category-pills-scroll" role="tablist">
                            <a href="/collections" class="category-pill ${state.activeCategoryId === 'all' ? 'active' : ''}" role="tab">All Collections</a>
                            ${categories.map(c => `
                                <a href="${c.route}" class="category-pill ${c.id === category.id ? 'active' : ''}" role="tab">${c.title}</a>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- 4. FILTER & SORT TOOLBAR -->
                <section class="collections-toolbar-section" aria-label="Catalog Filters & Sorting">
                    <div class="container">
                        <div class="collections-toolbar">
                            <div class="toolbar-left">
                                <button type="button" class="mira-btn-filter-drawer" data-action="toggle-mobile-filter" aria-label="Open Filter Controls">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
                                    <span>Filter & Refine</span>
                                </button>

                                <span class="results-count">Showing <strong>${filteredProducts.length}</strong> master creations</span>
                            </div>

                            <div class="toolbar-right">
                                <div class="filter-dropdown-group">
                                    <label for="filter-metal" class="sr-only">Filter by Metal</label>
                                    <select id="filter-metal" class="toolbar-select" data-action="filter-metal">
                                        <option value="all" ${state.filters.metal === 'all' ? 'selected' : ''}>Metal: All Metals</option>
                                        <option value="24K Yellow Gold" ${state.filters.metal === '24K Yellow Gold' ? 'selected' : ''}>24K Yellow Gold</option>
                                        <option value="22K Yellow Gold" ${state.filters.metal === '22K Yellow Gold' ? 'selected' : ''}>22K Royal Gold</option>
                                        <option value="18K Rose Gold" ${state.filters.metal === '18K Rose Gold' ? 'selected' : ''}>18K Rose Gold</option>
                                        <option value="950 Platinum" ${state.filters.metal === '950 Platinum' ? 'selected' : ''}>950 Platinum</option>
                                    </select>

                                    <label for="sort-by" class="sr-only">Sort Creations</label>
                                    <select id="sort-by" class="toolbar-select" data-action="sort-change">
                                        <option value="popular" ${state.sortBy === 'popular' ? 'selected' : ''}>Sort: Featured & Popular</option>
                                        <option value="price-low" ${state.sortBy === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                                        <option value="price-high" ${state.sortBy === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
                                        <option value="newest" ${state.sortBy === 'newest' ? 'selected' : ''}>Newest Additions</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <!-- Active Filter Chips -->
                        ${activeChips.length > 0 ? `
                            <div class="active-filter-chips-row">
                                <span class="chips-label">Active Filters:</span>
                                ${activeChips.map(chip => `
                                    <button type="button" class="filter-chip" data-action="remove-chip" data-filter-key="${chip.key}">
                                        <span>${chip.label}</span>
                                        <span class="chip-remove" aria-hidden="true">&times;</span>
                                    </button>
                                `).join('')}
                                <button type="button" class="clear-all-chips-btn" data-action="reset-filters">Clear All</button>
                            </div>
                        ` : ''}
                    </div>
                </section>

                <!-- 5. PRODUCT GRID INTEGRATION (PRODUCT DOMAIN API CONSUMPTION) -->
                <section class="collections-grid-section" aria-label="Product Catalog Grid">
                    <div class="container">
                        ${filteredProducts.length === 0 ? CollectionsView.renderEmptyState() : `
                            <div class="products-grid-layout" id="products-grid">
                                ${filteredProducts.map(product => {
                                    // Flow: Product Domain Card Component Integration
                                    return ProductCardComponent.render(product, {
                                        isWishlisted: isWishlisted(product.id),
                                        maxBadges: 2
                                    });
                                }).join('')}
                            </div>
                        `}
                    </div>
                </section>

                <!-- 6. RELATED COLLECTIONS SHOWCASE -->
                <section class="related-collections-section" aria-labelledby="related-heading" data-motion="section-reveal">
                    <div class="container">
                        <div class="collections-section-header">
                            <span class="collections-section-kicker">DISCOVER MORE</span>
                            <h2 id="related-heading" class="collections-section-title">COMPLEMENTARY COLLECTIONS</h2>
                            <div class="collections-gold-line" aria-hidden="true"></div>
                        </div>
                        <div class="related-grid">
                            ${categories.filter(c => c.id !== category.id).slice(0, 3).map(c => `
                                <a href="${c.route}" class="related-card" data-motion="card-lift">
                                    <div class="related-card-img" style="background-image: url('${c.heroImage}');"></div>
                                    <div class="related-card-content">
                                        <h4>${c.title}</h4>
                                        <span>Explore Category &rarr;</span>
                                    </div>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- 7. LUXURY CONCIERGE CTA -->
                ${CollectionsView.renderLuxuryCta()}
            </div>
        `;
    }

    /**
     * Renders Quick View Modal template.
     */
    static renderQuickViewModal(product) {
        if (!product) return '';
        const priceFormatted = ProductPricingEngine.formatCurrency(product.price || product.sellingPrice, product.currency || 'INR');

        return `
            <div class="quick-view-modal-backdrop" id="quick-view-modal" role="dialog" aria-modal="true" aria-label="${product.title}">
                <div class="quick-view-modal-dialog">
                    <button class="modal-close-btn" data-action="close-quick-view" aria-label="Close modal">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>

                    <div class="quick-view-grid">
                        <div class="quick-view-media">
                            <img src="${product.media?.primary || product.imagePrimary}" alt="${product.title}">
                        </div>
                        <div class="quick-view-info">
                            <span class="quick-view-tag">${product.purity || '999 Fine Gold'} | ${product.metal || '24K Gold'}</span>
                            <h2>${product.title}</h2>
                            <p class="quick-view-subtitle">${product.subtitle || product.shortDescription}</p>
                            <div class="quick-view-price">${priceFormatted}</div>
                            
                            <table class="quick-view-specs">
                                <tbody>
                                    <tr><td>Product Weight:</td><td><strong>${product.weight?.gross || product.weight || 15.0} grams</strong></td></tr>
                                    <tr><td>Hallmark Seal:</td><td><strong>${product.certification || 'BIS 100% Hallmarked'}</strong></td></tr>
                                    <tr><td>Availability:</td><td><strong>${product.availability === 'OUT_OF_STOCK' ? 'Out of Stock' : 'In Stock & Ready for Consultation'}</strong></td></tr>
                                </tbody>
                            </table>

                            <div class="quick-view-actions">
                                <a href="/book-appointment" class="collections-btn collections-btn-gold full-width">Book Showroom Appointment</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Empty state component when filters return zero products.
     */
    static renderEmptyState() {
        return `
            <div class="collections-empty-state" role="status">
                <div class="empty-icon" aria-hidden="true">&diamond;</div>
                <h3>No Masterpieces Match Your Active Filters</h3>
                <p>Try resetting metal or price filters to explore our full fine jewellery catalog.</p>
                <button type="button" class="collections-btn collections-btn-gold" data-action="reset-filters">Reset All Filters</button>
            </div>
        `;
    }

    /**
     * Shared Luxury Concierge CTA block.
     */
    static renderLuxuryCta() {
        return `
            <section class="collections-cta-banner" aria-labelledby="cta-heading" data-motion="section-reveal">
                <div class="container">
                    <div class="cta-banner-card">
                        <span class="cta-kicker">PERSONALIZED LUXURY CONCIERGE</span>
                        <h2 id="cta-heading">Bespoke Jewellery & Private Consultations</h2>
                        <p>Meet with our master goldsmiths and gemologists in a private suite to design your custom heirloom.</p>
                        <div class="cta-buttons">
                            <a href="/book-appointment" class="collections-btn collections-btn-gold">Book Private Viewing</a>
                            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" class="collections-btn collections-btn-outline">WhatsApp Concierge</a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
