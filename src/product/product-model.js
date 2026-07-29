/**
 * MIRA JEWELLERS — PRODUCT FOUNDATION (PHASE 12.1)
 * MODULE 01 — PRODUCT DATA MODEL
 * Canonical Enterprise Product Model.
 */

export class ProductModel {
    /**
     * Field Defaults & Constraints
     */
    static DEFAULTS = Object.freeze({
        BRAND: 'Mira Jewellers',
        GENDER: 'unisex',
        CURRENCY: 'INR',
        AVAILABILITY: 'IN_STOCK',
        TAX_RATE: 3 // 3% GST
    });

    /**
     * Factory method creating an immutable, normalized Product instance.
     * @param {Object} raw 
     * @returns {Readonly<ProductModel>}
     */
    static create(raw = {}) {
        return new ProductModel(raw).freeze();
    }

    /**
     * Validates product payload strictly.
     * @param {Object} p 
     * @returns {boolean}
     */
    static validate(p) {
        if (!p || typeof p !== 'object') {
            throw new Error('[ProductModel] Product payload must be a non-null object.');
        }

        const requiredFields = ['id', 'slug', 'sku', 'title', 'price', 'currency', 'category', 'collection'];
        for (const field of requiredFields) {
            if (p[field] === undefined || p[field] === null || p[field] === '') {
                throw new Error(`[ProductModel Validation] Missing required property: '${field}'`);
            }
        }

        if (typeof p.price !== 'number' || isNaN(p.price) || p.price < 0) {
            throw new Error('[ProductModel Validation] Property \'price\' must be a valid positive number.');
        }

        return true;
    }

    /**
     * Constructs canonical Product instance.
     * @param {Object} raw 
     */
    constructor(raw = {}) {
        const id = String(raw.id || raw.sku || `MIRA-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`);
        const title = String(raw.title || raw.name || 'Untitled Fine Jewelry');
        const slug = String(raw.slug || ProductModel.slugify(title));
        const sku = String(raw.sku || `SKU-${id.toUpperCase()}`);

        const price = Number(raw.price ?? raw.sellingPrice ?? raw.mrp ?? 0);
        const mrp = Number(raw.mrp ?? price);
        const discount = mrp > 0 ? Math.max(0, Math.round(((mrp - price) / mrp) * 100)) : Number(raw.discount || 0);

        // Core Identity
        this.id = id;
        this.slug = slug;
        this.sku = sku;

        // Display & Descriptions
        this.title = title;
        this.subtitle = String(raw.subtitle || raw.tagline || raw.shortTitle || title.split('|')[0].trim());
        this.description = String(raw.description || 'Handcrafted fine jewellery by Mira Jewellers.');
        this.shortDescription = String(raw.shortDescription || raw.description?.substring(0, 120) || this.description);

        // Categorization & Hierarchy
        this.collection = String(raw.collection || raw.category || 'fine-jewellery');
        this.category = String(raw.category || 'gold');
        this.subcategory = String(raw.subcategory || raw.subCategory || 'necklace');
        this.tags = Array.isArray(raw.tags) ? raw.tags.map(t => String(t).toLowerCase().trim()) : [];

        // Attributes & Demographics
        this.brand = String(raw.brand || ProductModel.DEFAULTS.BRAND);
        this.gender = String(raw.gender || ProductModel.DEFAULTS.GENDER);
        this.occasion = String(raw.occasion || 'Bridal & Festive');

        // Material Specifications
        this.metal = String(raw.metal || '24K Gold');
        this.purity = String(raw.purity || '999 Fine Gold');
        this.stone = String(raw.stone || raw.gemstone || 'Natural Polki Gemstones');
        this.diamond = String(raw.diamond || 'VVS-VS Certified Diamonds');
        this.certification = String(raw.certification || '100% BIS Hallmarked & Certified');

        // Physical Measurements
        this.weight = {
            gross: Number(raw.weight?.gross ?? raw.weight ?? 15.0),
            netGold: Number(raw.weight?.netGold ?? raw.weight ?? 14.0),
            unit: String(raw.weight?.unit || 'grams')
        };
        this.dimensions = {
            length: String(raw.dimensions?.length || '16-18 inches'),
            width: String(raw.dimensions?.width || '25 mm'),
            height: String(raw.dimensions?.height || '5 mm')
        };

        // Financials & Pricing
        this.price = price;
        this.mrp = mrp;
        this.discount = discount;
        this.currency = String(raw.currency || ProductModel.DEFAULTS.CURRENCY);

        // Inventory & Availability
        this.inventory = {
            stock: Number(raw.inventory?.stock ?? raw.stock ?? 10),
            reserved: Number(raw.inventory?.reserved ?? 0),
            lowStockThreshold: Number(raw.inventory?.lowStockThreshold ?? 3),
            warehouse: String(raw.inventory?.warehouse || 'Central Vault')
        };
        this.availability = String(raw.availability || (this.inventory.stock > 0 ? ProductModel.DEFAULTS.AVAILABILITY : 'OUT_OF_STOCK'));

        // Social Proof & Ratings
        this.rating = Number(raw.rating ?? 4.9);
        this.reviewCount = Number(raw.reviewCount ?? 12);

        // Feature Badges
        this.featured = Boolean(raw.featured ?? false);
        this.newArrival = Boolean(raw.newArrival ?? false);
        this.bestSeller = Boolean(raw.bestSeller ?? raw.bestseller ?? false);
        this.limitedEdition = Boolean(raw.limitedEdition ?? false);

        // Media Assets
        this.media = {
            primary: String(raw.media?.primary || raw.image || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85'),
            secondary: String(raw.media?.secondary || raw.hoverImage || raw.media?.primary || raw.image || 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1200&q=85'),
            gallery: Array.isArray(raw.media?.gallery) ? raw.media.gallery : [
                String(raw.media?.primary || raw.image || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85'),
                String(raw.media?.secondary || raw.hoverImage || 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=1200&q=85')
            ]
        };

        // Configurable Variants
        this.variants = Array.isArray(raw.variants) ? raw.variants : [
            {
                id: `${id}-var-std`,
                sku: `${sku}-STD`,
                label: 'Standard',
                metal: this.metal,
                purity: this.purity,
                price: this.price,
                inStock: true
            }
        ];

        // Metadata & SEO
        this.metadata = raw.metadata && typeof raw.metadata === 'object' ? raw.metadata : {};
        this.seo = {
            title: String(raw.seo?.title || `${title} | Mira Jewellers`),
            description: String(raw.seo?.description || this.shortDescription),
            keywords: Array.isArray(raw.seo?.keywords) ? raw.seo.keywords : ['gold', 'jewellery', 'mira jewellers'],
            canonicalUrl: String(raw.seo?.canonicalUrl || `https://www.mirajewellers.com/product/${slug}`)
        };

        // Timestamps
        this.createdAt = raw.createdAt ? new Date(raw.createdAt).toISOString() : new Date().toISOString();
        this.updatedAt = raw.updatedAt ? new Date(raw.updatedAt).toISOString() : new Date().toISOString();

        ProductModel.validate(this);
    }

    /**
     * Freeze instance for immutability.
     */
    freeze() {
        Object.freeze(this.weight);
        Object.freeze(this.dimensions);
        Object.freeze(this.inventory);
        Object.freeze(this.media);
        Object.freeze(this.media.gallery);
        Object.freeze(this.variants);
        Object.freeze(this.seo);
        Object.freeze(this.metadata);
        return Object.freeze(this);
    }

    /**
     * Helper to slugify string.
     */
    static slugify(str) {
        return String(str || '')
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\w\-]+/g, '')
            .replace(/\-\-+/g, '-');
    }
}
