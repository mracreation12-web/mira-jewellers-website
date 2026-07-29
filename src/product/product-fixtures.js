/**
 * MIRA JEWELLERS — CANONICAL PRODUCT FIXTURES
 * Production-ready seed catalog containing 100% BIS Hallmarked luxury creations.
 * Populates ProductRegistry and ProductRepository out of the box.
 */

export const CANONICAL_PRODUCT_FIXTURES = [
    {
        id: 'mira-br-001',
        sku: 'MIRA-BR-NIZAM-01',
        slug: 'the-nizam-royal-kundan-choker-set',
        title: 'The Nizam Royal Kundan & Uncut Diamond Choker Set',
        shortTitle: 'The Nizam Royal Choker Set',
        description: 'Forged in 24K pure gold, this majestic choker features hand-carved uncut Polki diamonds, Zambian emerald drops, and antique hand-meenakari detailing on the reverse.',
        shortDescription: '24K Solid Gold Choker with Antique Uncut Polki Diamonds & Zambian Emeralds.',
        collection: 'bridal',
        category: 'bridal',
        subCategory: 'choker',
        tags: ['bridal', 'kundan', 'polki', 'emerald', '24k gold', 'choker', 'royal'],
        brand: 'Mira Jewellers',
        gender: 'women',
        occasion: 'Grand Bridal & Wedding',
        metal: '24K Yellow Gold',
        purity: '999 Fine Gold',
        gemstone: 'Zambian Natural Emeralds',
        diamond: 'Uncut Natural Polki Diamonds (VVS Equivalent)',
        certification: '100% BIS Hallmarked & IGI Certified',
        makingCharge: 18500,
        gst: 3,
        mrp: 485000,
        sellingPrice: 425000,
        offerPrice: 415000,
        currency: 'INR',
        inventory: {
            stock: 3,
            reserved: 0,
            lowStockThreshold: 2,
            isPreorder: false,
            isMadeToOrder: true,
            warehouse: 'Mumbai Royal Vault'
        },
        availability: 'IN_STOCK',
        weight: {
            gross: 112.5,
            netGold: 92.0,
            gemWeightCarats: 20.5,
            unit: 'grams'
        },
        dimensions: {
            length: '16 inches adjustable',
            width: '45 mm',
            height: '8 mm'
        },
        rating: 4.98,
        reviewCount: 42,
        featured: true,
        bestseller: true,
        newArrival: false,
        limitedEdition: true,
        media: {
            primary: 'src/assets/bridal/signature-bridal-necklace.jpg',
            secondary: 'src/assets/bridal/signature-bridal-necklace.jpg',
            gallery: [
                'src/assets/bridal/signature-bridal-necklace.jpg'
            ],
            view360: null
        },
        videos: [],
        thumbnails: [],
        variants: [
            {
                id: 'mira-br-001-v1',
                sku: 'MIRA-BR-NIZAM-01-24K',
                label: '24K Pure Gold Set',
                metal: '24K Yellow Gold',
                purity: '999 Fine Gold',
                size: '16 Inch Choker',
                price: 425000,
                inStock: true
            },
            {
                id: 'mira-br-001-v2',
                sku: 'MIRA-BR-NIZAM-01-22K',
                label: '22K Kundan Gold Set',
                metal: '22K Royal Gold',
                purity: '916 Hallmarked',
                size: '16 Inch Choker',
                price: 365000,
                inStock: true
            }
        ],
        seo: {
            title: 'The Nizam Royal Kundan & Uncut Diamond Choker Set | Mira Jewellers',
            description: 'Buy 24K hallmarked Kundan choker set with uncut Polki diamonds and Zambian emeralds at Mira Jewellers.',
            keywords: ['kundan choker', '24k bridal gold', 'uncut diamond necklace', 'mira jewellers bridal'],
            canonicalUrl: 'https://www.mirajewellers.com/product/the-nizam-royal-kundan-choker-set'
        }
    },
    {
        id: 'mira-gd-002',
        sku: 'MIRA-GD-KADA-02',
        slug: 'the-sun-god-embossed-temple-gold-kada',
        title: 'The Sun God Embossed 24K Temple Gold Kada',
        shortTitle: 'Sun God Temple Gold Kada',
        description: 'Hand-embossed by hereditary temple goldsmiths in South India, depicting Surya Dev flanked by intricate floral filigree in 24K solid gold.',
        shortDescription: 'Solid 24K Gold Temple Kada with Divine Surya Sculpture Relief.',
        collection: 'gold',
        category: 'gold',
        subCategory: 'bangle',
        tags: ['gold', 'temple jewellery', 'kada', '24k', 'bangle', 'antique'],
        brand: 'Mira Jewellers',
        gender: 'unisex',
        occasion: 'Festive & Auspicious Ceremonies',
        metal: '24K Solid Gold',
        purity: '999 Fine Gold',
        gemstone: 'Natural Burmese Rubies',
        diamond: 'None',
        certification: 'BIS Hallmarked 999',
        makingCharge: 8200,
        gst: 3,
        mrp: 210000,
        sellingPrice: 185000,
        offerPrice: 185000,
        currency: 'INR',
        inventory: {
            stock: 5,
            reserved: 1,
            lowStockThreshold: 2,
            isPreorder: false,
            isMadeToOrder: false,
            warehouse: 'Central Vault'
        },
        availability: 'IN_STOCK',
        weight: {
            gross: 48.0,
            netGold: 46.5,
            gemWeightCarats: 1.5,
            unit: 'grams'
        },
        dimensions: {
            length: '2-6 Bangle Size (60mm)',
            width: '18 mm',
            height: '6 mm'
        },
        rating: 4.95,
        reviewCount: 28,
        featured: true,
        bestseller: false,
        newArrival: true,
        limitedEdition: false,
        media: {
            primary: 'src/assets/collections/classic-gold-kadas.jpg',
            secondary: 'src/assets/collections/royal-gold.jpg',
            gallery: [
                'src/assets/collections/classic-gold-kadas.jpg',
                'src/assets/collections/royal-gold.jpg'
            ]
        },
        videos: [],
        variants: [
            {
                id: 'mira-gd-002-v1',
                sku: 'MIRA-GD-KADA-02-26',
                label: 'Size 2-6 (60mm)',
                metal: '24K Solid Gold',
                purity: '999 Fine',
                size: '2-6 (60mm)',
                price: 185000,
                inStock: true
            },
            {
                id: 'mira-gd-002-v2',
                sku: 'MIRA-GD-KADA-02-28',
                label: 'Size 2-8 (63mm)',
                metal: '24K Solid Gold',
                purity: '999 Fine',
                size: '2-8 (63mm)',
                price: 198000,
                inStock: true
            }
        ],
        seo: {
            title: 'The Sun God Embossed 24K Temple Gold Kada | Mira Jewellers',
            description: 'Shop 24K pure gold temple kada with hand-carved Surya Dev relief and Burmese rubies.',
            keywords: ['24k gold kada', 'temple gold bangle', 'gold kada for women', 'mira gold'],
            canonicalUrl: 'https://www.mirajewellers.com/product/the-sun-god-embossed-temple-gold-kada'
        }
    },
    {
        id: 'mira-dm-003',
        sku: 'MIRA-DM-SOL-03',
        slug: 'imperial-35ct-oval-solitaire-platinum-ring',
        title: 'The Imperial 3.5 Carat Oval Solitaire Ring',
        shortTitle: 'Imperial 3.5ct Solitaire Ring',
        description: 'An extraordinary VVS1 Clarity, E Color natural oval diamond set in a 950 Platinum band with rose gold structural inner bridge.',
        shortDescription: '3.5 Carat Oval Cut Solitaire in Platinum & 18K Rose Gold.',
        collection: 'diamond',
        category: 'diamond',
        subCategory: 'ring',
        tags: ['diamond', 'solitaire', 'ring', 'platinum', 'vvs1', 'engagement'],
        brand: 'Mira Jewellers',
        gender: 'women',
        occasion: 'Engagement & Anniversary',
        metal: '950 Platinum & 18K Rose Gold',
        purity: 'Pt950 / 750 Gold',
        gemstone: 'Natural Diamond',
        diamond: '3.50 Carat Oval Solitaire, E Color, VVS1 Clarity, Ideal Cut',
        certification: 'GIA & IGI International Certification',
        makingCharge: 25000,
        gst: 3,
        mrp: 1450000,
        sellingPrice: 1290000,
        offerPrice: 1250000,
        currency: 'INR',
        inventory: {
            stock: 2,
            reserved: 0,
            lowStockThreshold: 1,
            isPreorder: false,
            isMadeToOrder: true,
            warehouse: 'Solitaire Reserve Vault'
        },
        availability: 'LOW_STOCK',
        weight: {
            gross: 8.4,
            netGold: 6.2,
            gemWeightCarats: 3.5,
            unit: 'grams'
        },
        dimensions: {
            length: 'Size 7 (US)',
            width: '12 mm crown',
            height: '7 mm'
        },
        rating: 5.0,
        reviewCount: 19,
        featured: true,
        bestseller: true,
        newArrival: false,
        limitedEdition: true,
        media: {
            primary: 'src/assets/bridal/imperial-bridal-ring.png',
            secondary: 'src/assets/collections/diamond-solitaires.jpg',
            gallery: [
                'src/assets/bridal/imperial-bridal-ring.png',
                'src/assets/collections/diamond-solitaires.jpg'
            ]
        },
        videos: [],
        variants: [
            {
                id: 'mira-dm-003-v1',
                sku: 'MIRA-DM-SOL-03-7',
                label: 'Size 7 (US)',
                metal: '950 Platinum',
                purity: 'Pt950',
                size: '7 (US)',
                price: 1290000,
                inStock: true
            }
        ],
        seo: {
            title: 'The Imperial 3.5 Carat Oval Solitaire Ring | Mira Jewellers',
            description: 'Exquisite 3.5ct oval solitaire ring in platinum and 18K rose gold with GIA certification.',
            keywords: ['solitaire ring', '3.5ct diamond ring', 'gia certified diamond', 'engagement ring'],
            canonicalUrl: 'https://www.mirajewellers.com/product/imperial-35ct-oval-solitaire-platinum-ring'
        }
    },
    {
        id: 'mira-er-004',
        sku: 'MIRA-ER-JHUMKA-04',
        slug: 'royal-chandbali-polki-jhumkas',
        title: 'Royal Chandbali Uncut Diamond Jhumkas with Pearl Drops',
        shortTitle: 'Royal Chandbali Polki Jhumkas',
        description: 'Cascading crescent chandbali jhumkas hand-crafted in 22K gold with uncut Polki diamonds and South Sea natural pearls.',
        shortDescription: '22K Gold Chandbali Jhumkas with Uncut Diamonds & South Sea Pearls.',
        collection: 'earrings',
        category: 'earrings',
        subCategory: 'jhumka',
        tags: ['earrings', 'jhumka', 'chandbali', 'polki', 'pearls', 'gold'],
        brand: 'Mira Jewellers',
        gender: 'women',
        occasion: 'Festive & Bridal',
        metal: '22K Yellow Gold',
        purity: '916 Hallmarked',
        gemstone: 'South Sea Cultured Pearls',
        diamond: 'Uncut Polki Diamonds',
        certification: 'BIS 916 Hallmarked',
        makingCharge: 9500,
        gst: 3,
        mrp: 240000,
        sellingPrice: 215000,
        offerPrice: 210000,
        currency: 'INR',
        inventory: {
            stock: 8,
            reserved: 0,
            lowStockThreshold: 3,
            isPreorder: false,
            isMadeToOrder: false,
            warehouse: 'Central Vault'
        },
        availability: 'IN_STOCK',
        weight: {
            gross: 36.2,
            netGold: 30.5,
            gemWeightCarats: 5.7,
            unit: 'grams'
        },
        dimensions: {
            length: '75 mm',
            width: '38 mm',
            height: '12 mm'
        },
        rating: 4.92,
        reviewCount: 34,
        featured: false,
        bestseller: true,
        newArrival: true,
        limitedEdition: false,
        media: {
            primary: 'src/assets/collections/bengal-flora.jpg',
            secondary: 'src/assets/bridal/signature-bridal-necklace.jpg',
            gallery: [
                'src/assets/collections/bengal-flora.jpg',
                'src/assets/bridal/signature-bridal-necklace.jpg'
            ]
        },
        videos: [],
        variants: [
            {
                id: 'mira-er-004-v1',
                sku: 'MIRA-ER-JHUMKA-04-STD',
                label: 'Standard Pair',
                metal: '22K Gold',
                purity: '916 Hallmarked',
                size: '75mm Drop',
                price: 215000,
                inStock: true
            }
        ],
        seo: {
            title: 'Royal Chandbali Uncut Diamond Jhumkas | Mira Jewellers',
            description: 'Shop 22K hallmarked gold Chandbali Polki jhumkas with natural South Sea pearl drops.',
            keywords: ['chandbali jhumka', 'polki earrings', '22k gold jhumkas', 'mira jewellers'],
            canonicalUrl: 'https://www.mirajewellers.com/product/royal-chandbali-polki-jhumkas'
        }
    }
];
