/**
 * MIRA JEWELLERS — COLLECTIONS CONFIGURATION
 * Enterprise Data & Category Registry
 * 
 * Supports unlimited collections through declarative configuration.
 */

export const COLLECTIONS_CONFIG = {
    landing: {
        title: 'OUR LUXURY COLLECTIONS',
        subtitle: 'Handcrafted Heritage & Contemporary Fine Ornaments Since 1985',
        heroTag: 'THE MAJESTIC GALLERY',
        heroDescription: 'An extraordinary assembly of 100% BIS Hallmarked 24K Gold, Polki Diamonds, and Royal Silver creations designed for those who cherish timeless refinement.',
        featuredIds: ['bridal', 'gold', 'diamond', 'flora', 'earrings', 'rings']
    },
    
    categories: [
        {
            id: 'bridal',
            slug: 'bridal',
            route: '/collections/bridal',
            alternateRoutes: ['/bridal-jewellery'],
            title: 'Bridal Heritage',
            tagline: '24K Hallmarked Gold & Kundan Masterpieces',
            heroDescription: 'Royalty forged in pure gold. Handcrafted bridal sets, chokers, and heirlooms created for your most sacred moments.',
            meta: {
                title: 'Bridal Heritage Collections | Mira Jewellers',
                description: 'Explore 100% BIS Hallmarked 24K gold bridal sets, antique Kundan chokers, and royal bridal jewellery.',
                keywords: 'bridal jewellery, gold bridal set, kundan choker, bridal jhumkas, hallmarked bridal gold'
            },
            badge: 'Heritage Collection',
            image: '/src/assets/collections/the-bridal-heritage.jpg',
            story: {
                heading: 'A Legacy of Eternal Vows',
                text: 'Every bridal piece from Mira Jewellers is an embodiment of traditional Indian grandeur and modern structural mastery. Sculpted by master artisans over hundreds of hours.',
                quote: 'Gold does not just adorn a bride; it tells the story of generations.'
            },
            banner: {
                title: 'The Nizam Royal Choker Set',
                subtitle: '24K Solid Gold with Antique Uncut Diamonds',
                cta: 'Explore Creation'
            }
        },
        {
            id: 'gold',
            slug: 'gold',
            route: '/collections/gold',
            alternateRoutes: ['/gold-jewellery', '/gold-fine-jewellery'],
            title: 'Royal Gold & Fine Jewellery',
            tagline: 'Pure 24K & 22K Hallmarked Gold Ornaments',
            heroDescription: 'From daily luxury to grand festive statement creations, celebrate the warmth of pure hallmarked gold.',
            meta: {
                title: 'Royal Gold & Fine Jewellery | Mira Jewellers',
                description: 'Discover handcrafted 24K and 22K gold rings, bangles, necklaces, and coins with lifetime purity guarantee.',
                keywords: 'gold jewellery, 24k gold necklace, 22k gold bangles, gold jhumkas, hallmarked gold'
            },
            badge: 'BIS 100% Hallmarked',
            image: '/src/assets/collections/royal-gold.jpg',
            story: {
                heading: 'Pure Gold, Unmatched Brilliance',
                text: 'Forged with exact precision, our gold collections balance structural lightness with ancient hand-carving techniques.',
                quote: 'Purity is not a feature; it is our foundation.'
            },
            banner: {
                title: 'Kada of the Sun God',
                subtitle: 'Embossed Temple Gold Kada in 24K Purity',
                cta: 'View Masterpiece'
            }
        },
        {
            id: 'diamond',
            slug: 'diamond',
            route: '/collections/diamond',
            alternateRoutes: ['/diamond-jewellery'],
            title: 'Diamond Solitaires',
            tagline: 'High-Clarity Certified Solitaires & Polki',
            heroDescription: 'Rare, ethically sourced natural diamonds cut with mathematical precision to maximize brilliance.',
            meta: {
                title: 'Diamond Solitaires & Fine Jewellery | Mira Jewellers',
                description: 'Certified solitaire rings, diamond necklaces, and artisan Polki earrings designed to captivate.',
                keywords: 'diamond solitaires, solitaire ring, diamond jhumka, polki necklace, certified diamonds'
            },
            badge: 'VVS-VS Certified',
            image: '/src/assets/collections/diamond-solitaires.jpg',
            story: {
                heading: 'Precision Cut, Infinite Reflection',
                text: 'Selected for flawless clarity and color, our diamonds are hand-set by master stone setters.',
                quote: 'Light captured forever inside timeless stones.'
            },
            banner: {
                title: 'The Imperial Solitaire Ring',
                subtitle: '3.5 Carat Oval Solitaire Set in Platinum & Rose Gold',
                cta: 'Discover Solitaire'
            }
        },
        {
            id: 'earrings',
            slug: 'earrings',
            route: '/collections/earrings',
            alternateRoutes: ['/earrings'],
            title: 'Artisanal Earrings & Jhumkas',
            tagline: 'Chandbalis, Jhumkas, Studs & Drops',
            heroDescription: 'Framing beauty with intricate gold filigree, pearl drops, and precious gemstone clusters.',
            meta: {
                title: 'Artisanal Gold & Diamond Earrings | Mira Jewellers',
                description: 'Shop gold jhumkas, diamond studs, traditional chandbalis, and modern drop earrings.',
                keywords: 'gold jhumkas, diamond earrings, chandbalis, gold studs, drop earrings'
            },
            badge: 'Signature Line',
            image: '/src/assets/collections/bengal-flora.jpg',
            story: {
                heading: 'Sculpted for Elegance',
                text: 'Designed with ergonomic balance to provide comfortable all-day wear without compromising opulent silhouette.',
                quote: 'Elegance begins at the turn of a head.'
            },
            banner: {
                title: 'Royal Peacock Chandbalis',
                subtitle: 'Meenakari Hand-Enamelled Gold Earrings',
                cta: 'Shop Earrings'
            }
        },
        {
            id: 'rings',
            slug: 'rings',
            route: '/collections/rings',
            alternateRoutes: ['/rings'],
            title: 'Rings & Solitaire Bands',
            tagline: 'Statement Cocktail Rings & Eternity Bands',
            heroDescription: 'Symbolic eternity rings, traditional cocktail gold bands, and solitaire engagement rings.',
            meta: {
                title: 'Gold & Diamond Rings | Mira Jewellers',
                description: 'Explore 24K gold bands, solitaire engagement rings, and artisanal cocktail rings.',
                keywords: 'gold rings, diamond rings, solitaire ring, engagement band, gold cocktail ring'
            },
            badge: 'Custom Sizing',
            image: '/src/assets/bridal/imperial-bridal-ring.png',
            story: {
                heading: 'Circles of Distinction',
                text: 'Handcrafted to sit comfortably against the skin while exhibiting breathtaking architectural dimension.',
                quote: 'A ring is a promise written in gold.'
            },
            banner: {
                title: 'The Eternal Lotus Ring',
                subtitle: '22K Gold Petal Band with Central Ruby',
                cta: 'Explore Rings'
            }
        },
        {
            id: 'necklaces',
            slug: 'necklaces',
            route: '/collections/necklaces',
            alternateRoutes: ['/necklaces'],
            title: 'Necklaces & Chokers',
            tagline: 'Heritage Chokers, Haar & Delicate Chains',
            heroDescription: 'From cascading temple gold haars to sleek modern gold chains for subtle daily sophistication.',
            meta: {
                title: 'Gold & Gemstone Necklaces | Mira Jewellers',
                description: 'Traditional gold haars, Kundan chokers, and modern diamond pendants.',
                keywords: 'gold necklace, gold choker, temple haar, kundan necklace, diamond pendant'
            },
            badge: 'Masterpiece Grade',
            image: '/src/assets/bridal/signature-bridal-necklace.jpg',
            story: {
                heading: 'Grace Around the Neck',
                text: 'Harmonious weight distribution and hand-strung pearls create an unforgettable neckline drape.',
                quote: 'Symmetry meets soul in every link.'
            },
            banner: {
                title: 'The Grand Royal Choker',
                subtitle: 'Multi-strand Gold & Pearl Heritage Haar',
                cta: 'View Necklaces'
            }
        },
        {
            id: 'bangles',
            slug: 'bangles',
            route: '/collections/bangles',
            alternateRoutes: ['/bangles'],
            title: 'Bangles & Kadas',
            tagline: 'Crafted Gold Kadas, Bracelets & Bangles',
            heroDescription: 'Solid gold kadas, stacked bangles, and delicate diamond-encrusted flexible bracelets.',
            meta: {
                title: 'Gold Bangles & Kadas | Mira Jewellers',
                description: 'Shop 24K hallmarked gold bangles, temple kadas, and diamond bracelets.',
                keywords: 'gold bangles, gold kada, diamond bracelet, gold kada pair, hallmark bangles'
            },
            badge: 'Artisanal Filigree',
            image: '/src/assets/bridal/classic-bridal-kadas.jpg',
            story: {
                heading: 'Rhythm in Motion',
                text: 'The resonant sound and tactile glow of solid gold bangles, polished to a glass mirror finish.',
                quote: 'Adornments that move with every gesture.'
            },
            banner: {
                title: 'Elephant Head Royal Kada',
                subtitle: 'Carved 24K Solid Gold Antique Pair',
                cta: 'Explore Bangles'
            }
        },
        {
            id: 'silver',
            slug: 'silver',
            route: '/collections/silver',
            alternateRoutes: ['/silver-jewellery'],
            title: '925 Sterling Silver',
            tagline: 'Royal Sterling Silver Sets & Articles',
            heroDescription: '92.5% pure hallmarked sterling silver jewellery, silver puja articles, and heritage ornaments.',
            meta: {
                title: '925 Sterling Silver Ornaments | Mira Jewellers',
                description: 'Handmade sterling silver necklaces, anklets, silver coins, and gift articles.',
                keywords: 'sterling silver, 925 silver, silver jewellery, silver payal, silver puja set'
            },
            badge: '925 Certified',
            image: '/src/assets/collections/diamond-solitaires.jpg',
            story: {
                heading: 'Moonlit Splendor',
                text: 'Tarnish-resistant 925 silver crafted with antique oxide finishes and sparkling zircon accents.',
                quote: 'Cool elegance forged in moonlight silver.'
            },
            banner: {
                title: 'The Oxidized Royal Silver Set',
                subtitle: 'Artisanal Tribal Motif Silver Necklace & Earrings',
                cta: 'Shop Silver'
            }
        },
        {
            id: 'daily-wear',
            slug: 'daily-wear',
            route: '/collections/daily-wear',
            alternateRoutes: ['/daily-jewellery'],
            title: 'Daily Luxury',
            tagline: 'Minimalist Lightweight Gold & Diamonds',
            heroDescription: 'Subtle, durable, and sophisticated designs made for everyday office and casual elegance.',
            meta: {
                title: 'Daily Wear Lightweight Gold Jewellery | Mira Jewellers',
                description: 'Lightweight gold chains, minimal diamond studs, and stackable daily rings.',
                keywords: 'daily wear gold, lightweight jewellery, office wear gold, minimal diamond studs'
            },
            badge: 'Lightweight & Comfort',
            image: '/src/assets/collections/royal-gold.jpg',
            story: {
                heading: 'Everyday Indulgence',
                text: 'Feather-light engineering ensures you look effortless from morning meetings to evening dinners.',
                quote: 'Luxury should be lived in every day.'
            },
            banner: {
                title: 'Minimal Geometric Gold Chain',
                subtitle: '18K Sleek Italian Link Chain',
                cta: 'View Daily Wear'
            }
        },
        {
            id: 'men',
            slug: 'men',
            route: '/collections/men',
            alternateRoutes: ['/mens-jewellery'],
            title: "Men's Collection",
            tagline: 'Gold Chains, Signet Rings, Kadas & Cufflinks',
            heroDescription: 'Bold masculine statement pieces in solid 24K gold, platinum, and rugged diamonds.',
            meta: {
                title: "Men's Gold Chains & Kadas | Mira Jewellers",
                description: "Heavy gold chains for men, solid gold signet rings, kadas, and designer cufflinks.",
                keywords: "mens gold chain, mens kada, gold signet ring, gold cufflinks, mens jewellery"
            },
            badge: 'Solid Weight',
            image: '/src/assets/bridal/imperial-bridal-ring.png',
            story: {
                heading: 'Bold Character, Unyielding Gold',
                text: 'Clean geometry, substantial gram weights, and refined matte textures crafted for discerning gentlemen.',
                quote: 'Strength shaped in pure precious metal.'
            },
            banner: {
                title: 'The Commander Signet Ring',
                subtitle: 'Heavy 24K Gold Ring with Onyx Inlay',
                cta: "Shop Men's"
            }
        },
        {
            id: 'kids',
            slug: 'kids',
            route: '/collections/kids',
            alternateRoutes: ['/kids-jewellery'],
            title: 'Kids & Infants',
            tagline: 'Hypoallergenic Gold Nazariyas & Bangles',
            heroDescription: 'Smooth-edged, lightweight gold and silver jewellery crafted safely for newborns and children.',
            meta: {
                title: 'Kids Gold Jewellery & Nazariyas | Mira Jewellers',
                description: 'Safe gold nazariyas, baby bangles, black bead bracelets, and small gold earrings.',
                keywords: 'baby gold kada, gold nazariya, kids gold earrings, baby silver anklet'
            },
            badge: 'Safe & Smooth Edge',
            image: '/src/assets/bridal/classic-bridal-kadas.jpg',
            story: {
                heading: 'Blessings Encased in Gold',
                text: 'Smooth rounded contours with zero sharp edges, designed with hypoallergenic purity for sensitive skin.',
                quote: 'Precious gifts for life’s newest joy.'
            },
            banner: {
                title: 'Royal Protection Nazariya',
                subtitle: '22K Gold & Black Coral Protective Bracelet',
                cta: 'Shop Kids'
            }
        },
        {
            id: 'gifts',
            slug: 'gifts',
            route: '/collections/gifts',
            alternateRoutes: ['/gifts-occasions', '/gifts'],
            title: 'Gifts & Occasions',
            tagline: 'Anniversary, Birthday & Festive Treasures',
            heroDescription: 'Curated gift boxes, gold coins, and timeless keepsakes to mark life’s milestone moments.',
            meta: {
                title: 'Gold & Silver Gift Collections | Mira Jewellers',
                description: 'Explore anniversary gifts, Lakshmi gold coins, corporate silver gifts, and bridal hampers.',
                keywords: 'gold coins, anniversary gift, wedding gift jewellery, silver gift articles'
            },
            badge: 'Luxury Gift Packaging',
            image: '/src/assets/collections/the-bridal-heritage.jpg',
            story: {
                heading: 'Memories Cast in Precious Metal',
                text: 'Packaged in handcrafted velvet cases with personalized certification and authenticity seals.',
                quote: 'Give a gift that outlasts time itself.'
            },
            banner: {
                title: '24K BIS Gold Coin Set',
                subtitle: 'Lakshmi-Ganesh Embossed 999.9 Purity Coin',
                cta: 'Browse Gifts'
            }
        }
    ],

    // Product Database catalog
    products: [
        {
            id: 'bridal-necklace-1',
            slug: 'bridal-necklace-1',
            sku: 'MIRA-BR-NECK-01',
            categoryId: 'bridal',
            title: 'Bridal Necklace 1',
            subtitle: '24K Solid Gold with Antique Kundan',
            price: 425000,
            originalPrice: 485000,
            purity: '24K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '92.0 g',
            inStock: true,
            isNew: true,
            isLimited: true,
            rating: 5.0,
            reviewsCount: 18,
            image: '/src/assets/bridal/signature-bridal-necklace.jpg'
        },
        {
            id: 'bridal-kada-1',
            slug: 'bridal-kada-1',
            sku: 'MIRA-BR-KADA-01',
            categoryId: 'bridal',
            title: 'Bridal Kada 1',
            subtitle: 'Carved 24K Solid Gold Antique Pair',
            price: 275000,
            originalPrice: 295000,
            purity: '24K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '68.5 g',
            inStock: true,
            isNew: true,
            isLimited: true,
            rating: 4.9,
            reviewsCount: 14,
            image: '/src/assets/bridal/classic-bridal-kadas.jpg'
        },
        {
            id: 'bridal-ring-1',
            slug: 'bridal-ring-1',
            sku: 'MIRA-BR-RING-01',
            categoryId: 'bridal',
            title: 'Bridal Ring 1',
            subtitle: '3.5 Carat Oval Solitaire Set in Platinum & Rose Gold',
            price: 1290000,
            originalPrice: 1450000,
            purity: 'Platinum 950 & VVS Diamond',
            metal: 'Platinum',
            weight: '8.4 g',
            inStock: true,
            isNew: true,
            isLimited: true,
            rating: 5.0,
            reviewsCount: 19,
            image: '/src/assets/bridal/imperial-bridal-ring.png'
        },
        {
            id: 'gold-necklace-1',
            slug: 'gold-necklace-1',
            sku: 'MIRA-GD-NECK-01',
            categoryId: 'gold',
            title: 'Gold Necklace 1',
            subtitle: 'Intricate Nature Leaf Filigree Pattern',
            price: 195000,
            originalPrice: 210000,
            purity: '22K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '48.0 g',
            inStock: true,
            isNew: true,
            isLimited: false,
            rating: 4.9,
            reviewsCount: 26,
            image: '/src/assets/collections/signature-gold-necklace.jpg'
        },
        {
            id: 'gold-kada-1',
            slug: 'gold-kada-1',
            sku: 'MIRA-GD-KADA-01',
            categoryId: 'gold',
            title: 'Gold Kada 1',
            subtitle: 'Embossed Temple Gold Kada in 24K Purity',
            price: 185000,
            originalPrice: 210000,
            purity: '24K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '46.5 g',
            inStock: true,
            isNew: true,
            isLimited: false,
            rating: 4.95,
            reviewsCount: 28,
            image: '/src/assets/collections/classic-gold-kadas.jpg'
        },
        {
            id: 'gold-ring-1',
            slug: 'gold-ring-1',
            sku: 'MIRA-GD-RING-01',
            categoryId: 'gold',
            title: 'Gold Ring 1',
            subtitle: '22K Gold Imperial Statement Cocktail Ring',
            price: 95000,
            originalPrice: 105000,
            purity: '22K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '14.8 g',
            inStock: true,
            isNew: false,
            isLimited: false,
            rating: 4.88,
            reviewsCount: 22,
            image: '/src/assets/collections/imperial-gold-ring.jpg'
        },
        {
            id: 'prod-bridal-01',
            slug: 'the-nizam-heritage-bridal-set',
            sku: 'MIRA-BR-NIZAM-01',
            categoryId: 'bridal',
            title: 'The Nizam Heritage Bridal Set',
            subtitle: '24K Solid Gold with Antique Kundan',
            price: 485000,
            originalPrice: 510000,
            purity: '24K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '142.5 g',
            inStock: true,
            isNew: true,
            isLimited: true,
            rating: 5.0,
            reviewsCount: 18,
            image: '/src/assets/bridal/signature-bridal-necklace.jpg'
        },
        {
            id: 'prod-bridal-02',
            slug: 'royal-temple-peacock-haar',
            sku: 'MIRA-BR-HAAR-02',
            categoryId: 'bridal',
            title: 'Royal Temple Peacock Haar',
            subtitle: 'Hand-carved Temple Motif Necklace',
            price: 360000,
            originalPrice: 380000,
            purity: '22K BIS Hallmark',
            metal: 'Antique Yellow Gold',
            weight: '98.2 g',
            inStock: true,
            isNew: false,
            isLimited: true,
            rating: 4.9,
            reviewsCount: 24,
            image: '/src/assets/collections/the-bridal-heritage.jpg'
        },
        {
            id: 'prod-gold-01',
            slug: 'imperial-sun-temple-kada-pair',
            sku: 'MIRA-GD-SUN-01',
            categoryId: 'gold',
            title: 'Imperial Sun Temple Kada Pair',
            subtitle: 'Embossed Solid Gold Bangle Set',
            price: 215000,
            originalPrice: 230000,
            purity: '24K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '56.4 g',
            inStock: true,
            isNew: true,
            isLimited: false,
            rating: 4.8,
            reviewsCount: 31,
            image: '/src/assets/collections/classic-gold-kadas.jpg'
        },
        {
            id: 'prod-gold-02',
            slug: 'bengal-flora-filigree-choker',
            sku: 'MIRA-GD-FLORA-02',
            categoryId: 'gold',
            title: 'Bengal Flora Filigree Choker',
            subtitle: 'Intricate Nature Leaf Pattern',
            price: 195000,
            originalPrice: 210000,
            purity: '22K BIS Hallmark',
            metal: 'Rose Gold Accent',
            weight: '48.0 g',
            inStock: true,
            isNew: false,
            isLimited: false,
            rating: 4.9,
            reviewsCount: 15,
            image: '/src/assets/collections/signature-gold-necklace.jpg'
        },
        {
            id: 'prod-diamond-01',
            slug: 'the-imperial-35-carat-solitaire',
            sku: 'MIRA-DM-SOL-01',
            categoryId: 'diamond',
            title: 'The Imperial 3.5 Carat Solitaire',
            subtitle: 'Oval Cut VVS1 Diamond in Platinum',
            price: 890000,
            originalPrice: 950000,
            purity: 'Platinum 950 & VVS Diamond',
            metal: 'Platinum',
            weight: '8.4 g',
            inStock: true,
            isNew: true,
            isLimited: true,
            rating: 5.0,
            reviewsCount: 9,
            image: '/src/assets/bridal/imperial-bridal-ring.png'
        },
        {
            id: 'prod-diamond-02',
            slug: 'cascade-solitaire-diamond-necklace',
            sku: 'MIRA-DM-CASC-02',
            categoryId: 'diamond',
            title: 'Cascade Solitaire Diamond Necklace',
            subtitle: 'Brilliant Round Cut Diamond Strand',
            price: 640000,
            originalPrice: 680000,
            purity: '18K Gold & VS Diamond',
            metal: 'White Gold',
            weight: '34.2 g',
            inStock: true,
            isNew: false,
            isLimited: true,
            rating: 4.9,
            reviewsCount: 12,
            image: '/src/assets/collections/diamond-solitaires.jpg'
        },
        {
            id: 'prod-earrings-01',
            slug: 'royal-peacock-kundan-chandbalis',
            sku: 'MIRA-ER-PEA-01',
            categoryId: 'earrings',
            title: 'Royal Peacock Kundan Chandbalis',
            subtitle: 'Enamelled Gold & Pearl Drop Earrings',
            price: 125000,
            originalPrice: 135000,
            purity: '22K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '32.1 g',
            inStock: true,
            isNew: true,
            isLimited: false,
            rating: 4.9,
            reviewsCount: 42,
            image: '/src/assets/collections/bengal-flora.jpg'
        },
        {
            id: 'prod-rings-01',
            slug: 'the-eternal-lotus-ruby-band',
            sku: 'MIRA-RG-LOT-01',
            categoryId: 'rings',
            title: 'The Eternal Lotus Ruby Band',
            subtitle: '22K Gold Petal Band with Central Ruby',
            price: 95000,
            originalPrice: 105000,
            purity: '22K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '14.8 g',
            inStock: true,
            isNew: false,
            isLimited: false,
            rating: 4.8,
            reviewsCount: 29,
            image: '/src/assets/collections/imperial-gold-ring.jpg'
        },
        {
            id: 'prod-necklaces-01',
            slug: 'grand-royal-queen-haar',
            sku: 'MIRA-NK-QUEEN-01',
            categoryId: 'necklaces',
            title: 'Grand Royal Queen Haar',
            subtitle: 'Multi-strand Pearl & Gold Choker',
            price: 320000,
            originalPrice: 345000,
            purity: '22K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '82.0 g',
            inStock: true,
            isNew: true,
            isLimited: true,
            rating: 5.0,
            reviewsCount: 19,
            image: '/src/assets/collections/the-bridal-heritage.jpg'
        },
        {
            id: 'prod-bangles-01',
            slug: 'elephant-head-antique-gold-kada-pair',
            sku: 'MIRA-BG-ELEP-01',
            categoryId: 'bangles',
            title: 'Elephant Head Antique Gold Kada Pair',
            subtitle: '24K Solid Gold Sculpted Bangles',
            price: 275000,
            originalPrice: 295000,
            purity: '24K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '68.5 g',
            inStock: true,
            isNew: false,
            isLimited: true,
            rating: 4.9,
            reviewsCount: 14,
            image: '/src/assets/bridal/classic-bridal-kadas.jpg'
        },
        {
            id: 'prod-silver-01',
            slug: 'oxidized-royal-silver-necklace-set',
            sku: 'MIRA-SV-TRIB-01',
            categoryId: 'silver',
            title: 'Oxidized Royal Silver Necklace Set',
            subtitle: '925 Sterling Silver Tribal Motif',
            price: 38000,
            originalPrice: 42000,
            purity: '925 Sterling Silver',
            metal: 'Silver',
            weight: '110.0 g',
            inStock: true,
            isNew: true,
            isLimited: false,
            rating: 4.7,
            reviewsCount: 56,
            image: '/src/assets/collections/diamond-solitaires.jpg'
        },
        {
            id: 'prod-daily-01',
            slug: 'minimal-geometric-italian-gold-chain',
            sku: 'MIRA-DL-ITAL-01',
            categoryId: 'daily-wear',
            title: 'Minimal Geometric Italian Gold Chain',
            subtitle: 'Sleek Lightweight 18K Chain',
            price: 45000,
            originalPrice: 49000,
            purity: '18K Gold',
            metal: 'Rose Gold',
            weight: '9.2 g',
            inStock: true,
            isNew: false,
            isLimited: false,
            rating: 4.8,
            reviewsCount: 68,
            image: '/src/assets/collections/royal-gold.jpg'
        },
        {
            id: 'prod-men-01',
            slug: 'the-commander-onyx-signet-ring',
            sku: 'MIRA-MN-ONYX-01',
            categoryId: 'men',
            title: 'The Commander Onyx Signet Ring',
            subtitle: 'Heavy 24K Gold Ring with Onyx Inlay',
            price: 115000,
            originalPrice: 125000,
            purity: '24K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '24.5 g',
            inStock: true,
            isNew: true,
            isLimited: false,
            rating: 4.9,
            reviewsCount: 22,
            image: '/src/assets/collections/imperial-gold-ring.jpg'
        },
        {
            id: 'prod-kids-01',
            slug: 'royal-protection-black-coral-nazariya',
            sku: 'MIRA-KD-NAZ-01',
            categoryId: 'kids',
            title: 'Royal Protection Black Coral Nazariya',
            subtitle: '22K Gold & Black Bead Baby Bracelet Pair',
            price: 28000,
            originalPrice: 31000,
            purity: '22K BIS Hallmark',
            metal: 'Yellow Gold',
            weight: '6.4 g',
            inStock: true,
            isNew: false,
            isLimited: false,
            rating: 5.0,
            reviewsCount: 38,
            image: '/src/assets/bridal/classic-bridal-kadas.jpg'
        },
        {
            id: 'prod-gifts-01',
            slug: 'lakshmi-ganesh-24k-pure-gold-coin-10g',
            sku: 'MIRA-GF-COIN-01',
            categoryId: 'gifts',
            title: 'Lakshmi-Ganesh 24K Pure Gold Coin (10g)',
            subtitle: '999.9 Fine Gold Certified Coin',
            price: 78000,
            originalPrice: 82000,
            purity: '24K 999.9 Purity',
            metal: 'Yellow Gold',
            weight: '10.0 g',
            inStock: true,
            isNew: true,
            isLimited: true,
            rating: 5.0,
            reviewsCount: 84,
            image: '/src/assets/collections/royal-gold.jpg'
        }
    ]
};
