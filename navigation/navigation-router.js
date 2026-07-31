/**
 * MIRA JEWELLERS — ENTERPRISE ROUTING SYSTEM
 * Scalable, modular, accessibility-compliant client-side router.
 */

import { Utils } from './navigation-utilities.js';
import { ProductRegistry } from '../src/product/product-registry.js';
import { COLLECTIONS_CONFIG } from '../src/collections/collections-config.js';

export class NavigationRouter {
    static instances = new WeakMap();

    static init(root, eventsLayer, stateLayer, domLayer) {
        if (!root) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationRouter(root, eventsLayer, stateLayer, domLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, eventsLayer, stateLayer, domLayer) {
        this.root = root;
        this.events = eventsLayer;
        this.state = stateLayer;
        this.dom = domLayer;

        this.routes = [];
        this.cache = new Map();
        this.guards = [];
        this.currentRoute = null;
        this.previousRoute = null;
        this.isTransitioning = false;
        
        // Setup abort controller for cleanup of dynamically attached listeners
        this.abortController = new AbortController();

        this._setupDefaultRoutes();
        this._bindHistoryEvents();
        this._bindLinkInterception();
        this._setupPrefetchObserver();
        
        // Execute initial routing based on current window location
        this._handleInitialRoute();
    }

    /**
     * Define the route registry with patterns, metadata, and view builders.
     */
    _setupDefaultRoutes() {
        const luxuryHeader = (title, subtitle = 'Mira Jewellers') => `
            <div class="luxury-page-header">
                <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                    <ol class="breadcrumb-list" role="list">
                        <li><a href="/" class="breadcrumb-link">Home</a></li>
                        <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                        <li><span class="breadcrumb-current" aria-current="page">${title}</span></li>
                    </ol>
                </nav>
                <h1 class="luxury-page-title">${title.toUpperCase()}</h1>
                <div class="luxury-gold-divider"></div>
                ${subtitle ? `<p class="luxury-page-subtitle">${subtitle}</p>` : ''}
            </div>
        `;

        this.registerRoute('/', {
            title: 'Mira Jewellers | Premium Gold & Silver Jewellery',
            description: 'Discover Mira Jewellers, a trusted destination for premium gold and silver jewellery, bridal collections, traditional designs, and elegant everyday pieces.',
            keywords: 'gold jewellery, silver jewellery, bridal jewellery, premium jewellery, hallmarked gold jewellery',
            breadcrumb: 'Home'
        }, () => {
            // Home is handled specially by showing .site-hero and hiding #router-outlet
            return '';
        });

        this.registerRoute('/collections', {
            title: 'Our Luxury Collections | Mira Jewellers',
            description: 'Explore our hand-crafted collections from nature-inspired motifs to timeless traditional bridal sets.',
            keywords: 'jewellery collections, bengal flora, royal heritage, minimal designs',
            breadcrumb: 'Collections'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Collections', 'Curated Craftsmanship Since 1985')}
                <div class="collections-grid">
                    <div class="collection-card" data-route="/collections/bridal">
                        <div class="collection-card-img" style="position: relative; overflow: hidden;">
                            <img src="src/assets/collections/the-bridal-heritage.jpg" alt="The Bridal Heritage – Mira Jewellers" style="width: 100%; height: 100%; object-fit: cover; object-position: center top; transition: transform 0.6s ease;" loading="lazy" decoding="async" />
                            <div class="gold-ring-pattern" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%);"></div>
                        </div>
                        <div class="collection-card-info">
                            <h3>THE BRIDAL HERITAGE</h3>
                            <p>100% BIS Hallmarked 24K Gold masterpieces.</p>
                            <a href="/collections/bridal" class="luxury-card-cta">Explore Heritage</a>
                        </div>
                    </div>
                    <div class="collection-card" data-route="/collections/gold">
                        <div class="collection-card-img" style="position: relative; overflow: hidden;">
                            <img src="src/assets/collections/royal-gold.jpg" alt="Royal Gold – Mira Jewellers" style="width: 100%; height: 100%; object-fit: cover; object-position: center; transition: transform 0.6s ease;" loading="lazy" decoding="async" />
                            <div class="gold-ring-pattern" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%);"></div>
                        </div>
                        <div class="collection-card-info">
                            <h3>ROYAL GOLD</h3>
                            <p>Elegant designs forged in timeless gold.</p>
                            <a href="/collections/gold" class="luxury-card-cta">Explore Gold</a>
                        </div>
                    </div>
                    <div class="collection-card" data-route="/collections/diamond">
                        <div class="collection-card-img" style="position: relative; overflow: hidden;">
                            <img src="src/assets/collections/silver-solitaires.jpg" alt="Silver Solitaires – Mira Jewellers" style="width: 100%; height: 100%; object-fit: cover; object-position: center; transition: transform 0.6s ease;" loading="lazy" decoding="async" />
                            <div class="gold-ring-pattern" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%);"></div>
                        </div>
                        <div class="collection-card-info">
                            <h3>SILVER SOLITAIRES</h3>
                            <p>Elegant 925 Sterling Silver jewellery crafted with timeless sophistication.</p>
                            <a href="/collections/diamond" class="luxury-card-cta">Explore Silver</a>
                        </div>
                    </div>
                    <div class="collection-card" data-route="/collections/flora">
                        <div class="collection-card-img" style="position: relative; overflow: hidden;">
                            <img src="src/assets/collections/bengal-flora.jpg" alt="Bengal Flora – Mira Jewellers" style="width: 100%; height: 100%; object-fit: cover; object-position: center; transition: transform 0.6s ease;" loading="lazy" decoding="async" />
                            <div class="gold-ring-pattern" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%);"></div>
                        </div>
                        <div class="collection-card-info">
                            <h3>BENGAL FLORA</h3>
                            <p>Floral-inspired traditional art and fine work.</p>
                            <a href="/collections/flora" class="luxury-card-cta">Explore Flora</a>
                        </div>
                    </div>
                </div>
            </div>
        `);

        // Sub-routes for collections
        const generateSubCollection = (name, desc) => {
            const isBridal = name.toLowerCase().includes('bridal');
            const isGold = name.toLowerCase().includes('gold');
            const isDiamond = name.toLowerCase().includes('diamond');
            const isSilver = name.toLowerCase().includes('silver');
            
            const imgNecklace = isGold
                ? 'src/assets/collections/signature-gold-necklace.jpg'
                : (isSilver ? 'src/assets/collections/signature-silver-necklace.jpg' : 'src/assets/bridal/signature-bridal-necklace.jpg');
                
            const altNecklace = isBridal
                ? 'Signature Bridal Gold Necklace – Mira Jewellers'
                : `Signature ${name} Necklace`;

            const imgKada = isGold
                ? 'src/assets/collections/classic-gold-kadas.jpg'
                : (isSilver ? 'src/assets/collections/classic-silver-kadas.jpg' : 'src/assets/bridal/classic-bridal-kadas.jpg');
                
            const altKada = isBridal
                ? 'Classic Bridal Gold Kadas – Mira Jewellers'
                : `Classic ${name} Kadas`;

            const imgRing = isGold
                ? 'src/assets/collections/imperial-gold-ring.jpg'
                : (isSilver ? 'src/assets/collections/imperial-silver-ring.jpg' : 'src/assets/bridal/imperial-bridal-ring.png');

            const altRing = isBridal
                ? 'Imperial Bridal Diamond Ring – Mira Jewellers'
                : `Imperial ${name} Ring`;

            const posNecklace = isBridal ? 'object-position: top center;' : 'object-position: center;';

            return `
            <div class="container page-content-container">
                <div class="luxury-page-header">
                    <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                        <ol class="breadcrumb-list" role="list">
                            <li><a href="/" class="breadcrumb-link">Home</a></li>
                            <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                            <li><a href="/collections" class="breadcrumb-link">Collections</a></li>
                            <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                            <li><span class="breadcrumb-current" aria-current="page">${name}</span></li>
                        </ol>
                    </nav>
                    <h1 class="luxury-page-title">${name.toUpperCase()} COLLECTION</h1>
                    <div class="luxury-gold-divider"></div>
                    <p class="luxury-page-subtitle">${desc}</p>
                </div>
                <div class="products-grid">
                    <div class="product-item-card" data-route="/product/${name.toLowerCase()}-necklace-1">
                        <div class="product-card-visual" style="position: relative; overflow: hidden;">
                            <img src="${imgNecklace}" alt="${altNecklace}" class="product-card-img" style="width:100%; height:100%; object-fit:cover; ${posNecklace} display:block;" loading="lazy" decoding="async" />
                        </div>
                        <div class="product-card-desc">
                            <h4>Signature ${name} Necklace</h4>
                            <p>Pure Artisanal Heritage</p>
                            <a href="/product/${name.toLowerCase()}-necklace-1" class="btn-product-view">View Creation</a>
                        </div>
                    </div>
                    <div class="product-item-card" data-route="/product/${name.toLowerCase()}-kada-1">
                        <div class="product-card-visual" style="position: relative; overflow: hidden;">
                            <img src="${imgKada}" alt="${altKada}" class="product-card-img" style="width:100%; height:100%; object-fit:cover; object-position:center; display:block;" loading="lazy" decoding="async" />
                        </div>
                        <div class="product-card-desc">
                            <h4>Classic ${name} Kadas</h4>
                            <p>Hand-carved Gold Embellishment</p>
                            <a href="/product/${name.toLowerCase()}-kada-1" class="btn-product-view">View Creation</a>
                        </div>
                    </div>
                    <div class="product-item-card" data-route="/product/${name.toLowerCase()}-ring-1">
                        <div class="product-card-visual" style="position: relative; overflow: hidden;">
                            <img src="${imgRing}" alt="${altRing}" class="product-card-img" style="width:100%; height:100%; object-fit:cover; object-position:center; display:block;" loading="lazy" decoding="async" />
                        </div>
                        <div class="product-card-desc">
                            <h4>Imperial ${name} Ring</h4>
                            <p>Stunning centerpiece design</p>
                            <a href="/product/${name.toLowerCase()}-ring-1" class="btn-product-view">View Creation</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        };

        this.registerRoute('/collections/bridal', {
            title: 'Bridal Heritage Collections | Mira Jewellers',
            description: 'Bridal masterpieces designed in 100% BIS Hallmarked Gold and Kundan.',
            keywords: 'bridal collection, wedding jewellery, gold bridal sets',
            breadcrumb: 'Bridal Collection'
        }, () => generateSubCollection('Bridal', 'Masterpieces handcrafted in 24K hallmark gold for your special day.'));

        this.registerRoute('/collections/gold', {
            title: 'Royal Gold Collection | Mira Jewellers',
            description: 'Stunning fine gold collections for modern elegance.',
            keywords: 'gold jewellery, fine gold rings, gold bangles',
            breadcrumb: 'Gold Collection'
        }, () => generateSubCollection('Gold', 'Elegant everyday wear and statement pieces in pure solid gold.'));

        this.registerRoute('/collections/diamond', {
            title: 'Silver Solitaires | Mira Jewellers',
            description: 'Explore designer rings, pendants, and bracelets crafted in 925 sterling silver.',
            keywords: 'silver rings, solitaire pendants, silver jewellery',
            breadcrumb: 'Silver Collection'
        }, () => generateSubCollection('Silver', 'Premium 925 Sterling Silver jewellery crafted for everyday elegance.'));

        this.registerRoute('/bridal-jewellery', {
            title: 'Bridal Jewellery Catalog | Mira Jewellers',
            description: 'Browse our traditional jhumkas, kadas, and necklaces crafted specifically for brides.',
            keywords: 'bridal jhumkas, traditional necklaces, kundan sets',
            breadcrumb: 'Bridal Jewellery'
        }, () => generateSubCollection('Bridal', 'Luxury gold chokers, necklaces, and matching kadas.'));

        this.registerRoute('/gold-jewellery', {
            title: 'Gold Fine Jewellery | Mira Jewellers',
            description: 'Traditional solid gold pieces and lightweight designs with lifetime hallmark guarantee.',
            keywords: '24k gold, hallmark gold ornaments, daily gold',
            breadcrumb: 'Gold Jewellery'
        }, () => generateSubCollection('Gold', 'Artisanal creations in 24K and 22K Hallmarked Gold.'));

        this.registerRoute('/gold-fine-jewellery', {
            title: 'Gold Fine Jewellery | Mira Jewellers',
            description: 'Traditional solid gold pieces and lightweight designs with lifetime hallmark guarantee.',
            keywords: '24k gold, hallmark gold ornaments, daily gold',
            breadcrumb: 'Gold Jewellery'
        }, () => generateSubCollection('Gold', 'Artisanal creations in 24K and 22K Hallmarked Gold.'));

        this.registerRoute('/diamond-jewellery', {
            title: 'Diamond Creations | Mira Jewellers',
            description: 'Stunning designs set in premium gold and high-clarity diamonds.',
            keywords: 'diamonds, solitaire rings, diamond necklaces',
            breadcrumb: 'Diamond Jewellery'
        }, () => generateSubCollection('Diamond', 'Elegance redefined with premium certified diamonds.'));

        this.registerRoute('/wishlist', {
            title: 'Your Private Wishlist | Mira Jewellers',
            description: 'Your curated list of premium gold and silver heritage designs.',
            keywords: 'wishlist, curated jewelry',
            breadcrumb: 'Wishlist'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Your Wishlist', 'Curated pieces reserved for future viewings')}
                <div class="wishlist-empty-state" style="text-align: center; padding: 48px 16px;">
                    <span class="wishlist-heart-gold" style="font-size: 48px; color: #C49A52; display: block; margin-bottom: 16px;">♡</span>
                    <p style="letter-spacing: 0.1em; color: var(--color-neutral-400); margin-bottom: 24px;">YOUR PRIVATE WISHLIST IS CURRENTLY EMPTY</p>
                    <a href="/collections" class="cta-btn btn-primary-gold" style="display: inline-block;">Browse Collections</a>
                </div>
            </div>
        `);

        this.registerRoute('/cart', {
            title: 'Your Shopping Bag | Mira Jewellers',
            description: 'Review your selected premium gold and silver creations.',
            keywords: 'cart, shopping bag',
            breadcrumb: 'Shopping Bag'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Shopping Bag', 'Your selected pieces awaiting booking')}
                <div class="cart-empty-state" style="text-align: center; padding: 48px 16px;">
                    <p style="letter-spacing: 0.1em; color: var(--color-neutral-400); margin-bottom: 24px;">YOUR SHOPPING BAG IS CURRENTLY EMPTY</p>
                    <a href="/collections" class="cta-btn btn-primary-gold" style="display: inline-block;">Explore Showroom</a>
                </div>
            </div>
        `);

        this.registerRoute('/account', {
            title: 'Customer Dashboard | Mira Jewellers',
            description: 'Access your private consultations, design blueprints, and wishlist.',
            keywords: 'customer login, dashboard',
            breadcrumb: 'My Account'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('My Account', 'Welcome to your private luxury workspace')}
                <div class="account-dashboard-layout" style="display: flex; gap: 40px; margin-top: 32px; flex-wrap: wrap;">
                    <div class="account-sidebar" style="flex: 1; min-width: 200px; border-right: 1px solid rgba(196, 154, 82, 0.2); padding-right: 20px;">
                        <ul class="account-nav-list" role="list" style="list-style: none; padding: 0;">
                            <li class="active" style="color: #C49A52; font-weight: bold; margin-bottom: 16px; cursor: pointer;">Overview</li>
                            <li style="margin-bottom: 16px; cursor: pointer; color: var(--color-neutral-400);">My Consultations</li>
                            <li style="margin-bottom: 16px; cursor: pointer; color: var(--color-neutral-400);">Bespoke Designs</li>
                            <li style="margin-bottom: 16px; cursor: pointer; color: var(--color-neutral-400);">Order History</li>
                        </ul>
                    </div>
                    <div class="account-main-content" style="flex: 3; min-width: 300px;">
                        <h3>Welcome back, Eleanor Vance</h3>
                        <p class="account-status-text" style="margin-top: 8px; color: var(--color-neutral-400);">Account Tier: <strong style="color: #C49A52;">Mira Club Privé</strong> Member</p>
                        <div class="dashboard-widgets" style="margin-top: 32px;">
                            <div class="widget-card" style="border: 1px solid rgba(196, 154, 82, 0.2); padding: 24px; border-radius: 4px;">
                                <h4 style="color: #C49A52; margin-bottom: 8px;">Next Viewing Session</h4>
                                <p style="font-size: 14px;">No sessions scheduled. <a href="/book-appointment" style="color: #C49A52; text-decoration: underline;">Book consultation</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `);

        this.registerRoute('/trust-authenticity', {
            title: 'Authenticity Guarantee | Mira Jewellers',
            description: 'Our promise of 100% BIS Hallmarked pure gold and premium silver.',
            keywords: 'authenticity, hallmark, certification',
            breadcrumb: 'Authenticity'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Authenticity Promise', 'Our unwavering commitment to absolute purity')}
                <div class="about-content-layout">
                    <h3>100% BIS HALLMARKED PURITY</h3>
                    <p>Every single jewellery piece created by Mira Jewellers bears the hallmark logo of the Bureau of Indian Standards (BIS), alongside the specific purity grade and the year of crafting.</p>
                </div>
            </div>
        `);

        this.registerRoute('/gold-rates', {
            title: 'Live 24K Gold Rates | Mira Jewellers',
            description: 'Check today\'s current live market rates for 24K and 22K gold.',
            keywords: 'live gold rates, gold prices today',
            breadcrumb: 'Live Gold Rates'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Live Gold Rates', 'Real-time market values for reference')}
                <div class="gold-rates-table-wrapper" style="max-width: 600px; margin: 32px auto; border: 1px solid rgba(196, 154, 82, 0.2); padding: 24px; border-radius: 4px;">
                    <table class="specs-table" style="width: 100%;">
                        <thead>
                            <tr style="border-bottom: 1px solid #C49A52; color: #C49A52;">
                                <th style="text-align: left; padding: 12px;">Purity Grade</th>
                                <th style="text-align: right; padding: 12px;">Price Per Gram (INR)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid rgba(196,154,82,0.1);">
                                <td style="padding: 12px;">24K Gold (99.9% Pure)</td>
                                <td style="text-align: right; padding: 12px; font-weight: bold;">₹7,450.00</td>
                            </tr>
                            <tr style="border-bottom: 1px solid rgba(196,154,82,0.1);">
                                <td style="padding: 12px;">22K Gold (91.6% Pure)</td>
                                <td style="text-align: right; padding: 12px; font-weight: bold;">₹6,830.00</td>
                            </tr>
                            <tr>
                                <td style="padding: 12px;">Premium Sterling Silver (92.5%)</td>
                                <td style="text-align: right; padding: 12px; font-weight: bold;">₹92.00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `);


        const giftsBuilder = () => `
            <div class="container page-content-container">
                ${luxuryHeader('Gifts & Occasions', 'Celebrate milestones with gifts that last a lifetime')}
                <div class="gifts-showcase-layout">
                    <div class="gift-banner" style="position: relative; border-radius: 4px; overflow: hidden; min-height: 380px; display: flex; align-items: center;">
                        <img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1600&q=85" alt="Luxury Gift Box Packaging" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;" />
                        <div class="gift-banner-overlay" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 100%);"></div>
                        <div class="gift-banner-content" style="position: relative; z-index: 2; padding: 40px; max-width: 600px;">
                            <h2 style="color: #FFFFFF; font-family: var(--font-primary, serif); font-size: 28px; letter-spacing: 0.1em; margin-bottom: 12px;">MEMORABLE MILESTONES</h2>
                            <p style="color: rgba(255,255,255,0.85); font-size: 14px; margin-bottom: 24px; line-height: 1.6;">Give the gift of pure BIS Hallmarked Gold and Premium Sterling Silver encased in bespoke luxury velvet packaging.</p>
                            <a href="/book-appointment" class="cta-btn btn-primary-gold">Consult Gift Advisor</a>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.registerRoute('/gifts', {
            title: 'Luxury Gift Collection | Mira Jewellers',
            description: 'Celebrate special moments with premium gold and silver corporate and wedding gifts.',
            keywords: 'silver coins, gold gifts, anniversary gifts',
            breadcrumb: 'Gifts'
        }, giftsBuilder);

        this.registerRoute('/gifts-occasions', {
            title: 'Luxury Gift Collection | Mira Jewellers',
            description: 'Celebrate special moments with premium gold and silver corporate and wedding gifts.',
            keywords: 'silver coins, gold gifts, anniversary gifts',
            breadcrumb: 'Gifts & Occasions'
        }, giftsBuilder);

        this.registerRoute('/our-story', {
            title: 'Our Heritage & Artistry | Mira Jewellers',
            description: 'Crafting fine jewellery since 1985. Read about our legacy, authenticity guarantees, and master artisans.',
            keywords: 'mira jewellers history, jewellery craft, legacy of trust',
            breadcrumb: 'Our Story'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Our Story', 'A Legacy of Trust, Artistry, and Elegance')}
                <div class="story-article-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; margin-top: 32px; align-items: center;">
                    <div class="story-article-text">
                        <p class="story-drop-cap" style="float: left; font-size: 56px; line-height: 40px; padding-top: 4px; padding-right: 12px; color: #C49A52; font-family: serif;">S</p>
                        <p>ince 1985, Mira Jewellers has been synonymous with standard-setting quality, traditional craftsmanship, and design integrity. We specialize in producing bespoke bridal creations and premium 24-carat gold and silver items in Bankura, West Bengal.</p>
                        <p>Every single piece that leaves our boutique is hallmarked by the Bureau of Indian Standards (BIS), ensuring the absolute highest level of purity. Our master craftsmen represent generations of royal jewellery designers, bringing age-old Kundan, Polki, and filigree techniques to life.</p>
                        <h3 style="color: #C49A52; font-family: serif; margin-top: 24px; margin-bottom: 12px;">THE PROMISE OF PURITY</h3>
                        <p>We pride ourselves on full transparency. Every transaction is backed by certified weight certificates, standard buyback assurances, and state-of-the-art XRF gold testing machines available in-store for verification.</p>
                    </div>
                    <div class="story-article-media-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=85" alt="Master Goldsmith Craftsmanship" style="width: 100%; height: 220px; object-fit: cover; border-radius: 4px;" />
                        <img src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=600&q=85" alt="Luxury Showroom Counter" style="width: 100%; height: 220px; object-fit: cover; border-radius: 4px;" />
                        <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=85" alt="Gold Purity Hallmark Verification" style="grid-column: span 2; width: 100%; height: 180px; object-fit: cover; border-radius: 4px;" />
                    </div>
                </div>
            </div>
        `);

        this.registerRoute('/book-appointment', {
            title: 'Schedule Private Consultation | Mira Jewellers',
            description: 'Book a virtual or in-showroom appointment with our senior design consultant.',
            keywords: 'book appointment, showroom appointment, virtual consultation',
            breadcrumb: 'Book Appointment'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Book Appointment', 'Enjoy a dedicated, private showroom consultation')}
                <div class="appointment-form-wrapper">
                    <form id="appointment-form" class="luxury-form">
                        <div class="form-row-two">
                            <div class="form-group">
                                <label for="appt-name">Full Name</label>
                                <input type="text" id="appt-name" required placeholder="e.g. Eleanor Vance" />
                            </div>
                            <div class="form-group">
                                <label for="appt-phone">Contact Number</label>
                                <input type="tel" id="appt-phone" required placeholder="e.g. +91 98765 43210" />
                            </div>
                        </div>
                        <div class="form-row-two">
                            <div class="form-group">
                                <label for="appt-email">Email Address</label>
                                <input type="email" id="appt-email" required placeholder="name@domain.com" />
                            </div>
                            <div class="form-group">
                                <label for="appt-type">Consultation Type</label>
                                <select id="appt-type">
                                    <option value="bridal">Heritage Bridal Styling (2 Hours)</option>
                                    <option value="custom">Bespoke Design & Customization (1.5 Hours)</option>
                                    <option value="virtual">Virtual Video Consult (45 Minutes)</option>
                                    <option value="viewing">Standard Showroom Viewing (1 Hour)</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-row-two">
                            <div class="form-group">
                                <label for="appt-date">Preferred Date</label>
                                <input type="date" id="appt-date" required />
                            </div>
                            <div class="form-group">
                                <label for="appt-time">Preferred Time Slot</label>
                                <select id="appt-time">
                                    <option value="morning">Morning (11:00 AM - 01:00 PM)</option>
                                    <option value="afternoon">Afternoon (01:00 PM - 04:00 PM)</option>
                                    <option value="evening">Evening (04:00 PM - 07:00 PM)</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="appt-notes">Special Requests / Specific Requirements</label>
                            <textarea id="appt-notes" rows="4" placeholder="Let us know what collections or custom ideas you'd like to explore..."></textarea>
                        </div>
                        <button type="submit" class="cta-btn btn-primary-gold full-width" style="margin-top: 16px;">Schedule Showroom Session</button>
                    </form>
                    <div id="appointment-success" class="luxury-form-success" style="display:none;" aria-live="polite">
                        <div class="success-icon-wrap">✓</div>
                        <h2>Appointment Scheduled</h2>
                        <p>Thank you. A concierge coordinator will contact you via phone within 2 hours to confirm your private viewing slot.</p>
                    </div>
                </div>
            </div>
        `);

        this.registerRoute('/search', {
            title: 'Search Catalog | Mira Jewellers',
            description: 'Search our gold and silver catalog for your next heritage piece.',
            keywords: 'search jewellery, lookup necklace, search gold',
            breadcrumb: 'Search'
        }, (route) => {
            const query = route.query.q || '';
            const resultsHtml = query 
                ? `<div class="search-query-header">Showing results for "<strong>${query}</strong>"</div>
                   <div class="products-grid">
                       <div class="product-item-card" data-route="/product/gold-choker-10">
                           <div class="product-card-visual"></div>
                           <div class="product-card-desc">
                               <h4>Signature Gold Choker</h4>
                               <p>BIS 24K Gold Filigree</p>
                               <a href="/product/gold-choker-10" class="btn-product-view">View Details</a>
                           </div>
                       </div>
                       <div class="product-item-card" data-route="/product/solitaire-earrings-12">
                           <div class="product-card-visual"></div>
                           <div class="product-card-desc">
                               <h4>Heritage Solitaire Studs</h4>
                               <p>Premium Certified Diamonds</p>
                               <a href="/product/solitaire-earrings-12" class="btn-product-view">View Details</a>
                           </div>
                       </div>
                   </div>`
                : `<div class="no-search-query">
                       <p>ENTER A KEYWORD TO SEARCH OUR EXCLUSIVE CATALOG</p>
                       <div class="form-group" style="max-width: 500px; margin: 24px auto;">
                           <input type="text" id="inline-search-input" class="luxury-input" placeholder="Search bracelets, rings, necklaces..." />
                       </div>
                   </div>`;

            return `
                <div class="container page-content-container">
                    ${luxuryHeader('Search Results', 'Browse our physical and digital inventories')}
                    <div class="search-page-results-panel">
                        ${resultsHtml}
                    </div>
                </div>
            `;
        });

        this.registerRoute('/contact', {
            title: 'Contact Our Showrooms | Mira Jewellers',
            description: 'Find address, map directions, and customer care details for Mira Jewellers.',
            keywords: 'contact details, showroom location, phone number',
            breadcrumb: 'Contact'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Contact Us', 'We are here to assist with your bespoke inquiries')}
                <div class="contact-details-grid">
                    <div class="contact-showroom-info">
                        <h3>FLAGSHIP BOUTIQUE</h3>
                        <p class="boutique-address">Main Road, Near College More,<br>Bankura, West Bengal - 722101</p>
                        <p class="boutique-phone"><strong>Phone:</strong> +91 3242 250 888 / +91 98321 45678</p>
                        <p class="boutique-email"><strong>Email:</strong> concierge@mirajewellers.com</p>
                        <div class="showroom-hours">
                            <h4>Hours of Operation</h4>
                            <p>Monday - Saturday: 10:30 AM - 08:30 PM</p>
                            <p>Sunday: 11:00 AM - 06:00 PM</p>
                        </div>
                    </div>
                    <div class="contact-map-card">
                        <div class="map-visual-placeholder" style="position: relative; min-height: 320px; overflow: hidden; border-radius: 4px;">
                            <img src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1200&q=85" alt="Mira Jewellers Store Front" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;" />
                            <div class="map-overlay-luxury" style="position: relative; z-index: 2; padding: 24px; background: rgba(10,10,10,0.85); margin: 24px; border: 1px solid rgba(196,154,82,0.3); border-radius: 4px; text-align: center;">
                                <span class="map-pin-gold" style="font-size: 24px; display: block; margin-bottom: 8px;">📍</span>
                                <h4 style="color: #C49A52; margin-bottom: 8px;">Mira Flagship Showroom</h4>
                                <p style="font-size: 12px; color: rgba(255,255,255,0.7); margin-bottom: 16px;">Bankura, West Bengal</p>
                                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" class="btn-map-link">Get Driving Directions</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `);

        this.registerRoute('/about', {
            title: 'About The Brand | Mira Jewellers',
            description: 'Learn about our standards, BIS certifications, exchange policies, and brand philosophy.',
            keywords: 'about brand, certified jewellery, gold buyback',
            breadcrumb: 'About'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('About Us', 'A Legacy Built on Craftsmanship and Purity')}
                <div class="about-content-layout">
                    <div class="owner-portrait-hero" style="display: flex; gap: 40px; margin-bottom: 40px; flex-wrap: wrap; align-items: center;">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85" alt="Mira Jewellers Store Founder & Managing Director" style="width: 260px; height: 320px; object-fit: cover; border-radius: 4px; border: 1px solid rgba(196,154,82,0.3);" />
                        <div class="owner-bio" style="flex: 1; min-width: 280px;">
                            <span style="color: #C49A52; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase;">Founder & Master Craftsman</span>
                            <h3 style="font-family: serif; font-size: 24px; margin-top: 4px; margin-bottom: 12px; color: #FFFFFF;">Subhash Chandra Roy</h3>
                            <p style="line-height: 1.7; color: rgba(255,255,255,0.8); margin-bottom: 16px;">"Our journey began in 1985 in Bankura with a singular vow: to deliver 100% BIS Hallmarked gold with absolute craftsmanship integrity. For four decades, our patrons have trusted us to craft their family heirlooms."</p>
                            <p style="font-size: 13px; color: #C49A52; font-style: italic;">— Managing Director, Mira Jewellers</p>
                        </div>
                    </div>
                    <h3>WHO WE ARE</h3>
                    <p>Mira Jewellers is a premier design house specializing in producing high-end heritage gold and silver jewelry. Our design team focuses on blending ancient design philosophies with contemporary trends to build timeless heirlooms.</p>
                    <div class="about-pillars">
                        <div class="pillar-col">
                            <h4>100% Certified</h4>
                            <p>Every gold design features 916 and 999 hallmark engravings and includes third-party lab verification certificates.</p>
                        </div>
                        <div class="pillar-col">
                            <h4>Heritage Craft</h4>
                            <p>We work exclusively with certified hereditary Karigars skilled in traditional hand-carving techniques.</p>
                        </div>
                        <div class="pillar-col">
                            <h4>Bespoke Customization</h4>
                            <p>Consult with our designer team to create custom, single-edition bridal and statement pieces.</p>
                        </div>
                    </div>
                </div>
            </div>
        `);

        this.registerRoute('/privacy-policy', {
            title: 'Privacy Policy | Mira Jewellers',
            description: 'Understand how Mira Jewellers manages and protects your personal data.',
            keywords: 'privacy policy, cookie data protection',
            breadcrumb: 'Privacy Policy'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Privacy Policy', 'Your trust is our highest priority')}
                <div class="legal-content-wrapper">
                    <h3>1. Information Collection</h3>
                    <p>We collect personal information such as name, email, phone number, and preferences only when you explicitly submit them through appointment booking or newsletter registration forms.</p>
                    <h3>2. Data Security</h3>
                    <p>All collected contact and appointment details are securely encrypted using enterprise SSL layers. We do not sell, rent, or distribute database contacts to third parties.</p>
                </div>
            </div>
        `);

        this.registerRoute('/terms', {
            title: 'Terms of Service | Mira Jewellers',
            description: 'Read the terms of use, showroom visitation codes, and product purchase terms.',
            keywords: 'terms and conditions, booking codes',
            breadcrumb: 'Terms of Service'
        }, () => `
            <div class="container page-content-container">
                ${luxuryHeader('Terms of Service', 'Visitations, pricing, and buyback agreements')}
                <div class="legal-content-wrapper">
                    <h3>1. Showroom Appointments</h3>
                    <p>Appointments are subject to slot availability. Booking confirmation messages do not constitute final reservations until confirmed directly by our sales desk coordinators.</p>
                    <h3>2. Pricing & Custom Orders</h3>
                    <p>Live gold rate fluctuations apply to all purchases. Custom orders require a standard non-refundable advance fee before design blueprints are signed off.</p>
                </div>
            </div>
        `);

        this.registerRoute('/not-found', {
            title: 'Page Not Found | Mira Jewellers',
            description: 'The requested luxury creation or page could not be located.',
            keywords: '404, missing page',
            breadcrumb: 'Not Found'
        }, () => `
            <div class="container page-content-container error-404-container">
                <h1 class="gold-404-title">404</h1>
                <h2>CREATION NOT FOUND</h2>
                <div class="luxury-gold-divider"></div>
                <p>The requested page or collection does not exist in our registry. It may have been retired or moved to our private archives.</p>
                <a href="/" class="cta-btn btn-primary-gold" style="margin-top: 24px; display: inline-block;">Return to Main Gallery</a>
            </div>
        `);

        // Dynamic Routes mapping regex pattern matching
        this.registerRoute('/product/:id', {
            title: 'Luxury Creation Details | Mira Jewellers',
            description: 'Explore the weight, diamond counts, and specifications of this signature Mira piece.',
            keywords: 'product details, jewelry weight, certificate details',
            breadcrumb: 'Product'
        }, (route) => {
            const rawParam = (route.params.id || 'signature-necklace').trim();
            const registry = ProductRegistry.getInstance();

            // 1. Primary lookup in ProductRegistry by ID, slug, or SKU
            let product = registry.getById(rawParam) || registry.getBySlug(rawParam) || registry.getBySku(rawParam);

            // 2. Fallback lookup in COLLECTIONS_CONFIG products
            if (!product && COLLECTIONS_CONFIG.products) {
                product = COLLECTIONS_CONFIG.products.find(p => p.id === rawParam || p.slug === rawParam || p.sku === rawParam);
            }

            // 3. Fallback normalized matching
            if (!product) {
                const norm = rawParam.toLowerCase();
                const pool = [...registry.getAll(), ...(COLLECTIONS_CONFIG.products || [])];
                product = pool.find(p => {
                    const pSlug = (p.slug || '').toLowerCase();
                    const pId = (p.id || '').toLowerCase();
                    const pSku = (p.sku || '').toLowerCase();
                    const pTitle = (p.title || '').toLowerCase();
                    return pSlug === norm || pId === norm || pSku === norm || norm.includes(pSlug) || pSlug.includes(norm) || norm.includes(pId) || pTitle.includes(norm);
                });
            }

            // 4. Dynamic category mapping if route param is a generated name
            if (!product) {
                const norm = rawParam.toLowerCase();
                let img = 'src/assets/collections/royal-gold.jpg';
                let title = rawParam.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
                let metal = '24K Hallmarked Solid Gold';
                let weight = '48.50 grams';
                let cert = '100% BIS Hallmarked & Certified';
                let sku = `MIRA-${rawParam.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)}`;
                let desc = 'Handcrafted fine luxury ornament forged in pure hallmarked gold by Mira Jewellers.';

                if (norm.includes('bridal') && norm.includes('necklace')) {
                    img = 'src/assets/bridal/signature-bridal-necklace.jpg';
                    title = 'Bridal Necklace 1';
                    metal = '24K Yellow Gold';
                    weight = '92.0 grams';
                } else if (norm.includes('bridal') && (norm.includes('kada') || norm.includes('bangle'))) {
                    img = 'src/assets/bridal/classic-bridal-kadas.jpg';
                    title = 'Bridal Kada 1';
                    metal = '24K Solid Gold';
                    weight = '68.5 grams';
                } else if (norm.includes('bridal') && norm.includes('ring')) {
                    img = 'src/assets/bridal/imperial-bridal-ring.png';
                    title = 'Bridal Ring 1';
                    metal = '950 Platinum & 18K Rose Gold';
                    weight = '8.4 grams';
                } else if (norm.includes('gold') && norm.includes('necklace')) {
                    img = 'src/assets/collections/signature-gold-necklace.jpg';
                    title = 'Gold Necklace 1';
                    metal = '22K Yellow Gold';
                    weight = '48.0 grams';
                } else if (norm.includes('gold') && (norm.includes('kada') || norm.includes('bangle'))) {
                    img = 'src/assets/collections/classic-gold-kadas.jpg';
                    title = 'Gold Kada 1';
                    metal = '24K Solid Gold';
                    weight = '46.5 grams';
                } else if (norm.includes('gold') && norm.includes('ring')) {
                    img = 'src/assets/collections/imperial-gold-ring.jpg';
                    title = 'Gold Ring 1';
                    metal = '22K Yellow Gold';
                    weight = '14.8 grams';
                } else if ((norm.includes('silver') || norm.includes('diamond')) && norm.includes('necklace')) {
                    img = 'src/assets/collections/signature-silver-necklace.jpg';
                    title = 'Silver Necklace 1';
                    metal = '925 Sterling Silver';
                    weight = '32.0 grams';
                    sku = 'MIRA-SIL-NECK-01';
                    desc = 'Handcrafted 925 Sterling Silver necklace designed for timeless elegance.';
                } else if ((norm.includes('silver') || norm.includes('diamond')) && (norm.includes('kada') || norm.includes('bangle'))) {
                    img = 'src/assets/collections/classic-silver-kadas.jpg';
                    title = 'Silver Kada 1';
                    metal = '925 Sterling Silver';
                    weight = '42.5 grams';
                    sku = 'MIRA-SIL-KADA-01';
                    desc = 'Hand-carved 925 Sterling Silver kadas crafted for everyday sophistication.';
                } else if ((norm.includes('silver') || norm.includes('diamond')) && norm.includes('ring')) {
                    img = 'src/assets/collections/imperial-silver-ring.jpg';
                    title = 'Silver Ring 1';
                    metal = '925 Sterling Silver';
                    weight = '7.5 grams';
                    sku = 'MIRA-SIL-RING-01';
                    desc = 'Solitaire ring forged in 925 Sterling Silver.';
                }

                product = {
                    id: rawParam,
                    sku: sku,
                    title: title,
                    description: desc,
                    metal: metal,
                    weight: weight,
                    certification: cert,
                    image: img
                };
            }

            let img = product.image || '/src/assets/collections/royal-gold.jpg';
            if (img && !img.startsWith('/') && !img.startsWith('http') && !img.startsWith('data:')) {
                img = '/' + img;
            }
            const title = product.title || 'Mira Fine Jewelry Creation';
            const desc = product.description || product.shortDescription || product.subtitle || 'Handcrafted fine jewellery creation by Mira Jewellers.';
            const designId = product.sku || (product.id ? product.id.toUpperCase() : 'MIRA-CREATION');
            const metal = product.metal || '24K Hallmarked Solid Gold';
            const weight = typeof product.weight === 'object' ? `${product.weight.gross || product.weight.netGold || 15.0} grams` : (product.weight || '48.50 grams');
            const cert = product.certification || '100% BIS Hallmarked & GIA Certified';
            const priceFormatted = product.price ? `₹${Number(product.price).toLocaleString('en-IN')}` : 'Price Upon Consultation';

            return `
                <div class="container page-content-container">
                    <div class="luxury-page-header">
                        <nav class="breadcrumb-nav" aria-label="Breadcrumb">
                            <ol class="breadcrumb-list" role="list">
                                <li><a href="/" class="breadcrumb-link">Home</a></li>
                                <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                                <li><a href="/collections" class="breadcrumb-link">Collections</a></li>
                                <li><span class="breadcrumb-separator" aria-hidden="true">/</span></li>
                                <li><span class="breadcrumb-current" aria-current="page">${title}</span></li>
                            </ol>
                        </nav>
                    </div>
                    <div class="product-detail-layout">
                        <div class="product-gallery-side">
                            <div class="product-gallery-box" style="position: relative; height: 420px; border-radius: 4px; overflow: hidden; border: 1px solid rgba(196,154,82,0.2);">
                                <img src="${img}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover;" />
                            </div>
                        </div>
                        <div class="product-specs-side">
                            <span class="product-tag-category">MIRA HERITAGE PIECE</span>
                            <h1 class="product-detail-title">${title}</h1>
                            <div class="product-price-label">${priceFormatted}</div>
                            <div class="luxury-gold-divider" style="margin-inline: 0;"></div>
                            <p class="product-detail-description" style="margin-bottom: 20px; line-height: 1.6; color: rgba(255,255,255,0.8);">${desc}</p>
                            
                            <table class="specs-table">
                                <tbody>
                                    <tr>
                                        <td>Design ID</td>
                                        <td>${designId}</td>
                                    </tr>
                                    <tr>
                                        <td>Metal Type</td>
                                        <td>${metal}</td>
                                    </tr>
                                    <tr>
                                        <td>Average Weight</td>
                                        <td>${weight}</td>
                                    </tr>
                                    <tr>
                                        <td>Certification</td>
                                        <td>${cert}</td>
                                    </tr>
                                </tbody>
                            </table>
                            
                            <div class="product-action-block">
                                <a href="/book-appointment" class="cta-btn btn-primary-gold full-width text-center" style="display: block; text-align: center;">Book Private Viewing Slot</a>
                                <button type="button" class="cta-btn btn-outline full-width" style="margin-top: 12px;" id="btn-add-wishlist">Add to Private Wishlist</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        this.registerRoute('/category/:slug', {
            title: 'Category Catalog | Mira Jewellers',
            description: 'Discover specialized categories of pendants, jhumkas, and bracelets.',
            keywords: 'jewelry category, gold pendants, rings catalog',
            breadcrumb: 'Category'
        }, (route) => {
            const slug = route.params.slug || 'necklaces';
            const catName = slug.toUpperCase();
            return `
                <div class="container page-content-container">
                    ${luxuryHeader(catName, `Signature designs matching the ${slug} aesthetic`)}
                    <div class="products-grid">
                        <div class="product-item-card" data-route="/product/${slug}-design-1">
                            <div class="product-card-visual"></div>
                            <div class="product-card-desc">
                                <h4>Premium ${catName} Design Alpha</h4>
                                <p>BIS Hallmarked Gold</p>
                                <a href="/product/${slug}-design-1" class="btn-product-view">View Creation</a>
                            </div>
                        </div>
                        <div class="product-item-card" data-route="/product/${slug}-design-2">
                            <div class="product-card-visual"></div>
                            <div class="product-card-desc">
                                <h4>Premium ${catName} Design Beta</h4>
                                <p>Exquisite craftsmanship</p>
                                <a href="/product/${slug}-design-2" class="btn-product-view">View Creation</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    /**
     * Compile pattern path strings to regular expressions to support param matching.
     */
    registerRoute(pathPattern, metadata, viewBuilder) {
        const paramNames = [];
        // Match occurrences of :param_name and compile them to capture groups
        const regexPath = pathPattern
            .replace(/:([^\/]+)/g, (_, name) => {
                paramNames.push(name);
                return '([^\\/]+)';
            })
            .replace(/\//g, '\\/');

        const regex = new RegExp(`^${regexPath}$`);
        
        this.routes.push({
            pattern: pathPattern,
            regex: regex,
            paramNames: paramNames,
            meta: metadata,
            render: viewBuilder
        });
    }

    /**
     * Binds history popstate events.
     */
    _bindHistoryEvents() {
        this._boundPopState = (e) => {
            const path = window.location.pathname + window.location.search;
            this.navigate(path, e.state || {}, true);
        };
        window.addEventListener('popstate', this._boundPopState);
    }

    /**
     * Intercepts local clicks to avoid page reloads.
     */
    _bindLinkInterception() {
        const handleLinkClick = (e) => {
            const link = e.target.closest('a');
            if (!link) return;

            // Skip anchor tags that are not navigation routes
            const href = link.getAttribute('href');
            if (!href) return;

            // Bypass conditions
            const target = link.getAttribute('target');
            const bypass = link.hasAttribute('data-bypass-router');
            const isExternal = href.startsWith('http') || href.startsWith('//');
            const isHash = href.startsWith('#');
            const isTelOrMail = href.startsWith('tel:') || href.startsWith('mailto:');

            if (target === '_blank' || bypass || isExternal || isHash || isTelOrMail) {
                return;
            }

            // Perform client-side routing
            e.preventDefault();
            this.navigate(href);
        };

        document.body.addEventListener('click', handleLinkClick, { signal: this.abortController.signal });
    }

    /**
     * Resolves path to a matching route definition, extracts parameters and queries.
     */
    _resolveRoute(pathAndQuery) {
        // Strip hash fragments before route resolution — hashes are browser-only anchors
        const withoutHash = pathAndQuery.split('#')[0] || '/';
        const [rawPath, queryString] = withoutHash.split('?');
        const path = (rawPath.endsWith('/') && rawPath.length > 1) ? rawPath.slice(0, -1) : (rawPath || '/');

        // Search in registry
        for (const route of this.routes) {
            const match = path.match(route.regex);
            if (match) {
                const params = {};
                route.paramNames.forEach((name, idx) => {
                    params[name] = decodeURIComponent(match[idx + 1]);
                });

                const query = {};
                if (queryString) {
                    const searchParams = new URLSearchParams(queryString);
                    for (const [key, value] of searchParams.entries()) {
                        query[key] = value;
                    }
                }

                return {
                    route: route,
                    params: params,
                    query: query,
                    path: path,
                    fullPath: path + (queryString ? '?' + queryString : '')
                };
            }
        }

        // Fallback to not-found route
        const notFoundRoute = this.routes.find(r => r.pattern === '/not-found');
        return {
            route: notFoundRoute,
            params: {},
            query: {},
            path: '/not-found',
            fullPath: '/not-found'
        };
    }

    /**
     * Navigates to a specific path and manages history.
     */
    async navigate(pathAndQuery, state = {}, isPopState = false) {
        if (this.isTransitioning) return;

        // Handle hash-only navigation natively (e.g. #main-content)
        const hashOnly = pathAndQuery.startsWith('#');
        if (hashOnly) {
            const targetId = pathAndQuery.substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
            return;
        }

        const resolved = this._resolveRoute(pathAndQuery);
        const currentPath = this.currentRoute ? this.currentRoute.fullPath : '';

        // Prevent redundant routing clicks
        if (resolved.fullPath === currentPath && !isPopState) {
            return;
        }

        // 1. Run Guard framework check
        const guardAllowed = await this._executeGuards(resolved);
        if (!guardAllowed) {
            return;
        } else if (typeof guardAllowed === 'string') {
            this.navigate(guardAllowed, state, isPopState);
            return;
        }

        // Close search, drawer overlay, and mega menus before changing routes
        this._dismissOverlayMenus();

        this.isTransitioning = true;
        this.events.emit('route:changing', { to: resolved, from: this.currentRoute });

        // Save current scroll position to state object
        if (this.currentRoute) {
            this.currentRoute.scrollPosition = window.scrollY;
            this.cache.set(this.currentRoute.fullPath, {
                scrollPosition: window.scrollY
            });
        }

        const isFirstLoad = !this.previousRoute && !this.currentRoute;

        // Trigger transition out (skip on initial page load to prevent flash)
        if (!isFirstLoad) {
            await this._transitionOut();
        }

        // Save current as previous
        this.previousRoute = this.currentRoute;
        this.currentRoute = resolved;

        // Perform view swap
        this._performViewSwap(resolved);

        // Update document head metadata (SEO & A11y Page Title)
        this._updatePageMetadata(resolved.route.meta);

        // Update navigation active states
        this._updateActiveNavigationStates(resolved.path);

        // History state sync
        if (!isPopState) {
            const finalState = { ...state, path: resolved.fullPath };
            window.history.pushState(finalState, '', resolved.fullPath);
        }

        // Trigger transition in (skip on first load — elements already visible)
        if (!isFirstLoad) {
            await this._transitionIn();
        }

        // Scroll restoration
        if (resolved.path === '/') {
            // Home: restore cached scroll or stay at current position on first load
            const cachedRouteData = this.cache.get(resolved.fullPath);
            if (cachedRouteData && cachedRouteData.scrollPosition !== undefined) {
                window.scrollTo({ top: cachedRouteData.scrollPosition, behavior: 'instant' });
            } else if (!isFirstLoad) {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }
        } else {
            // Inner pages: always scroll to top
            window.scrollTo({ top: 0, behavior: 'instant' });
        }

        // Focus Restoration: set focus to main-content skip link or dynamic title
        if (!isFirstLoad) {
            this._restoreFocus();
        }

        this.isTransitioning = false;
        this.events.emit('route:changed', { to: resolved, from: this.previousRoute });

        // Bind form listeners if rendering book-appointment page
        if (resolved.path === '/book-appointment') {
            this._bindAppointmentForm();
        }
    }

    /**
     * Swaps path in history without adding history index.
     */
    replace(pathAndQuery, state = {}) {
        const resolved = this._resolveRoute(pathAndQuery);
        const finalState = { ...state, path: resolved.fullPath };
        window.history.replaceState(finalState, '', resolved.fullPath);
        this.navigate(resolved.fullPath, finalState, true);
    }

    /**
     * Standard go back API.
     */
    back() {
        window.history.back();
    }

    /**
     * Standard go forward API.
     */
    forward() {
        window.history.forward();
    }

    /**
     * Refreshes / reloads the active route view.
     */
    reloadRoute() {
        if (this.currentRoute) {
            this.navigate(this.currentRoute.fullPath, {}, true);
        }
    }

    getCurrentRoute() {
        return this.currentRoute ? { ...this.currentRoute } : null;
    }

    getPreviousRoute() {
        return this.previousRoute ? { ...this.previousRoute } : null;
    }

    isActive(path) {
        if (!this.currentRoute) return false;
        return this.currentRoute.path === path;
    }

    getRouteMetadata(path) {
        const resolved = this._resolveRoute(path);
        return resolved ? resolved.route.meta : null;
    }

    subscribe(eventName, callback) {
        this.events.subscribe(eventName, callback);
    }

    unsubscribe(eventName, callback) {
        this.events.unsubscribe(eventName, callback);
    }

    /**
     * Add navigation middleware guard block function.
     */
    addGuard(guardFn) {
        this.guards.push(guardFn);
    }

    /**
     * Execute middleware list sequentially.
     */
    async _executeGuards(toRoute) {
        for (const guard of this.guards) {
            try {
                const res = await guard(toRoute, this.currentRoute);
                if (res === false || typeof res === 'string') {
                    return res;
                }
            } catch (err) {
                console.error('RouteGuard error:', err);
                return false;
            }
        }
        return true;
    }

    /**
     * Close overlay menus (drawer, search, mega-menus) using current system states.
     */
    _dismissOverlayMenus() {
        if (this.state) {
            this.state.updateState({
                search: 'Closed',
                mobileMenu: 'Closed',
                megaMenu: 'Closed'
            });
        }
    }

    /**
     * Performs physical layout and content swap.
     */
    _performViewSwap(resolvedRoute) {
        const outlet = document.getElementById('router-outlet');
        const heroSection = document.querySelector('.site-hero');
        const mainContent = document.getElementById('main-content');
        
        if (!outlet) return;

        // Collect homepage sections (children of main that are NOT the hero and NOT the router outlet)
        const homepageSections = mainContent 
            ? Array.from(mainContent.children).filter(el => 
                el !== outlet && !el.classList.contains('site-hero') && el.id !== 'router-outlet'
              )
            : [];

        if (resolvedRoute.path === '/') {
            // Home page: Show Hero section and all homepage sections, hide dynamic outlet
            if (heroSection) {
                heroSection.style.display = '';
                // Trigger ScrollTrigger refresh after display change
                try {
                    if (typeof ScrollTrigger !== 'undefined') {
                        requestAnimationFrame(() => ScrollTrigger.refresh());
                    }
                } catch (_) { /* ScrollTrigger may not be globally available */ }
            }
            homepageSections.forEach(el => { el.style.display = ''; });
            outlet.style.display = 'none';
            outlet.innerHTML = '';
        } else {
            // Inner pages: Hide Hero section and homepage sections, show router outlet
            if (heroSection) {
                heroSection.style.display = 'none';
            }
            homepageSections.forEach(el => { el.style.display = 'none'; });
            outlet.style.display = 'block';
            outlet.style.opacity = '1';
            
            // Invoke the view template builder
            const viewBuilder = resolvedRoute.route.render;
            outlet.innerHTML = viewBuilder(resolvedRoute);
        }
    }

    /**
     * Transition out animation with support for GSAP and reduced motion settings.
     */
    _transitionOut() {
        return new Promise(resolve => {
            const outlet = document.getElementById('router-outlet');

            // Only fade the router outlet — never animate the Hero section directly
            // (Hero has its own GSAP/ScrollTrigger lifecycle)
            if (!outlet || outlet.style.display === 'none') {
                resolve();
                return;
            }

            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReduced || typeof gsap === 'undefined') {
                outlet.style.opacity = '0';
                resolve();
            } else {
                gsap.to(outlet, {
                    opacity: 0,
                    duration: 0.2,
                    ease: 'power2.out',
                    onComplete: resolve
                });
            }
        });
    }

    /**
     * Transition in animation.
     */
    _transitionIn() {
        return new Promise(resolve => {
            const outlet = document.getElementById('router-outlet');
            const heroSection = document.querySelector('.site-hero');

            // For home route, ensure hero is fully visible without router animation
            if (this.currentRoute && this.currentRoute.path === '/') {
                if (heroSection) heroSection.style.opacity = '1';
                resolve();
                return;
            }

            if (!outlet || outlet.style.display === 'none') {
                resolve();
                return;
            }

            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReduced || typeof gsap === 'undefined') {
                outlet.style.opacity = '1';
                resolve();
            } else {
                gsap.fromTo(outlet, 
                    { opacity: 0 }, 
                    { opacity: 1, duration: 0.25, ease: 'power2.inOut', onComplete: resolve }
                );
            }
        });
    }

    /**
     * Updates HTML headers and elements for SEO meta targets.
     */
    _updatePageMetadata(meta) {
        if (!meta) return;

        // Update document tab title
        document.title = meta.title || 'Mira Jewellers';

        // Update standard meta tags
        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', meta.description || '');
        }

        const keywordsTag = document.querySelector('meta[name="keywords"]');
        if (keywordsTag) {
            keywordsTag.setAttribute('content', meta.keywords || '');
        }

        // Canonical URL update
        let canonicalTag = document.querySelector('link[rel="canonical"]');
        if (canonicalTag) {
            canonicalTag.setAttribute('href', window.location.href);
        }
    }

    /**
     * Scans and highlights active link anchors with classes and aria attributes.
     */
    _updateActiveNavigationStates(activePath) {
        // Scope exclusively to desktop header and mobile drawer navigation links
        const navLinks = document.querySelectorAll('#site-navigation .nav-link, .navigation-mobile .drawer-link');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            const parentItem = link.closest('.nav-item');
            if (href === activePath) {
                link.classList.add('active', 'active-route');
                link.setAttribute('aria-current', 'page');
                if (parentItem) {
                    parentItem.classList.add('active-nav-item');
                }
            } else {
                link.classList.remove('active', 'active-route');
                link.removeAttribute('aria-current');
                if (parentItem) {
                    parentItem.classList.remove('active-nav-item');
                }
            }
        });
    }

    /**
     * Restore keyboard focus index for accessibility guidelines.
     */
    _restoreFocus() {
        // Focus the page title or main container for keyboard/screen-reader accessibility
        const titleElement = document.querySelector('#router-outlet .luxury-page-title, #router-outlet h1, .luxury-page-title, h1');
        if (titleElement) {
            titleElement.setAttribute('tabindex', '-1');
            titleElement.focus();
        } else {
            const main = document.getElementById('main-content');
            if (main) {
                main.setAttribute('tabindex', '-1');
                main.focus();
            }
        }
    }

    /**
     * Handles routing when directly opening a URL or refreshing the page.
     */
    _handleInitialRoute() {
        // Use pathname + search only — hash fragments are not routes
        const path = window.location.pathname + window.location.search;
        
        // Inject router outlet container into main container alongside hero
        const main = document.getElementById('main-content');
        if (main && !document.getElementById('router-outlet')) {
            const outlet = document.createElement('div');
            outlet.id = 'router-outlet';
            outlet.className = 'router-outlet-container';
            outlet.style.cssText = 'display: none; opacity: 1; min-height: 50vh;';
            main.appendChild(outlet);
        }

        // Replace current history state so back/forward works from the start
        const initialState = { path: path };
        window.history.replaceState(initialState, '', window.location.href);

        // Perform initial routing call
        this.navigate(path, initialState, true);
    }

    /**
     * Intercepts form submit inside appointment view template.
     */
    _bindAppointmentForm() {
        const form = document.getElementById('appointment-form');
        const success = document.getElementById('appointment-success');
        if (!form || !success) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            form.style.display = 'none';
            success.style.display = 'block';
            success.focus();
        }, { once: true });
    }

    /**
     * Prefetching strategy utilizing hover logic and viewport IntersectionObserver.
     */
    _setupPrefetchObserver() {
        // Link hovers to trigger eager prefetching or caching
        const handleMouseEnter = (e) => {
            const link = e.target.closest('a');
            if (!link) return;
            const href = link.getAttribute('href');
            if (href && href.startsWith('/') && !this.cache.has(href)) {
                this._prefetchRoute(href);
            }
        };

        document.body.addEventListener('mouseenter', handleMouseEnter, { 
            capture: true, 
            passive: true, 
            signal: this.abortController.signal 
        });

        // Intersection Observer to prefetch visible links in background
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const link = entry.target;
                        const href = link.getAttribute('href');
                        if (href && href.startsWith('/') && !this.cache.has(href)) {
                            if (window.requestIdleCallback) {
                                window.requestIdleCallback(() => this._prefetchRoute(href));
                            } else {
                                setTimeout(() => this._prefetchRoute(href), 100);
                            }
                        }
                        observer.unobserve(link);
                    }
                });
            }, { rootMargin: '100px' });

            // Watch nav links
            const watchLinks = () => {
                const navLinks = document.querySelectorAll('header a[href^="/"], footer a[href^="/"]');
                navLinks.forEach(link => observer.observe(link));
            };

            // Run when main thread is idle
            if (window.requestIdleCallback) {
                window.requestIdleCallback(watchLinks);
            } else {
                setTimeout(watchLinks, 500);
            }
        }
    }

    /**
     * Fetch templates in background and add to Route Cache mapping.
     */
    _prefetchRoute(path) {
        if (this.cache.has(path)) return;
        const resolved = this._resolveRoute(path);
        
        // Cache placeholder mapping configuration
        this.cache.set(path, {
            prefetched: true,
            meta: resolved.route.meta
        });
        
        if (typeof requestIdleCallback !== 'undefined') {
            requestIdleCallback(() => {
                console.log(`[Router] Prefetched route cache: ${path}`);
            });
        }
    }

    /**
     * Internal debug api for verifying state and router parameters.
     */
    _debugDump() {
        return {
            currentRoute: this.currentRoute,
            previousRoute: this.previousRoute,
            cacheKeys: Array.from(this.cache.keys()),
            routesCount: this.routes.length,
            guardsCount: this.guards.length,
            isTransitioning: this.isTransitioning
        };
    }

    /**
     * Cleanups all event subscriptions and controller nodes.
     */
    destroy() {
        this.abortController.abort();
        if (this._boundPopState) {
            window.removeEventListener('popstate', this._boundPopState);
            this._boundPopState = null;
        }
        this.cache.clear();
        this.routes = [];
        this.guards = [];
        const outlet = document.getElementById('router-outlet');
        if (outlet) outlet.remove();
        NavigationRouter.instances.delete(this.root);
        console.log('NavigationRouter: Destroyed.');
    }
}
