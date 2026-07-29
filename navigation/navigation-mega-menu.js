/**
 * MIRA JEWELLERS — NAVIGATION MEGA MENU MODULE
 * Dynamically constructs and manages mega menu overlay components and transitions.
 */

export class NavigationMegaMenu {
    static init(root, domLayer, eventsLayer) {
        return new NavigationMegaMenu(root, domLayer, eventsLayer);
    }

    constructor(root, domLayer, eventsLayer) {
        this.root = root;
        this.dom = domLayer;
        this.eventsLayer = eventsLayer;
        
        this._injectMegaMenu();
        this._bindEvents();
    }

    _injectMegaMenu() {
        const placeholders = this.dom.get('megaMenuPlaceholders');
        if (!placeholders || placeholders.length === 0) return;

        // Placeholder 0 (Bridal Jewellery)
        if (placeholders[0]) {
            placeholders[0].innerHTML = `
                <div class="container mega-menu-container">
                    <div class="mega-menu-grid">
                        <div class="mega-menu-col featured-col">
                            <div class="mega-featured-banner">
                                <div class="banner-image-placeholder"></div>
                                <div class="banner-content">
                                    <h4 class="banner-title">The Bridal Heritage</h4>
                                    <p class="banner-desc">Masterpieces in 24K Hallmark Gold</p>
                                    <a href="/bridal-jewellery" class="banner-link">Explore Collection</a>
                                </div>
                            </div>
                        </div>
                        <div class="mega-menu-col">
                            <h4 class="mega-title">Collections</h4>
                            <ul class="mega-links" role="list">
                                <li><a href="/gold-jewellery">Traditional Gold</a></li>
                                <li><a href="/diamond-jewellery">Polki & Diamond</a></li>
                                <li><a href="/antique-jewellery">Antique Kundan</a></li>
                                <li><a href="/silver-jewellery">Royal Silver Sets</a></li>
                            </ul>
                        </div>
                        <div class="mega-menu-col">
                            <h4 class="mega-title">By Category</h4>
                            <ul class="mega-links" role="list">
                                <li><a href="/necklaces">Heritage Necklaces</a></li>
                                <li><a href="/bangles">Kadas & Bangles</a></li>
                                <li><a href="/earrings">Jhumkas & Chandbalis</a></li>
                                <li><a href="/rings">Bridal Rings</a></li>
                            </ul>
                        </div>
                        <div class="mega-menu-col">
                            <h4 class="mega-title">Concierge Services</h4>
                            <ul class="mega-links" role="list">
                                <li><a href="/book-appointment">Showroom Booking</a></li>
                                <li><a href="/concierge">Virtual Consultation</a></li>
                                <li><a href="/custom-designs">Bespoke Design Service</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        }

        // Placeholder 1 (Collections)
        if (placeholders[1]) {
            placeholders[1].innerHTML = `
                <div class="container mega-menu-container">
                    <div class="mega-menu-grid">
                        <div class="mega-menu-col featured-col">
                            <div class="mega-featured-banner">
                                <div class="banner-image-placeholder"></div>
                                <div class="banner-content">
                                    <h4 class="banner-title">Bengal Flora</h4>
                                    <p class="banner-desc">Handcrafted nature-inspired motifs</p>
                                    <a href="/collections/begal-flora" class="banner-link">Discover Flora</a>
                                </div>
                            </div>
                        </div>
                        <div class="mega-menu-col">
                            <h4 class="mega-title">Curated Lines</h4>
                            <ul class="mega-links" role="list">
                                <li><a href="/collections/bengal-flora">Bengal Flora</a></li>
                                <li><a href="/collections/royal-heritage">Royal Heritage</a></li>
                                <li><a href="/collections/daily-luxury">Daily Luxury</a></li>
                                <li><a href="/collections/modern-minimal">Modern Minimal</a></li>
                            </ul>
                        </div>
                        <div class="mega-menu-col">
                            <h4 class="mega-title">New Arrivals</h4>
                            <ul class="mega-links" role="list">
                                <li><a href="/new/gold">Summer Gold 2026</a></li>
                                <li><a href="/new/solitaires">The Solitaire Promise</a></li>
                                <li><a href="/new/silver">Fine Sterling Silver</a></li>
                            </ul>
                        </div>
                        <div class="mega-menu-col">
                            <h4 class="mega-title">Exclusive Milestones</h4>
                            <ul class="mega-links" role="list">
                                <li><a href="/gifts/anniversary">Anniversary Gifts</a></li>
                                <li><a href="/gifts/wedding">Wedding Favours</a></li>
                                <li><a href="/gifts/corporate">Premium Corporate</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        }
    }

    _bindEvents() {
        const items = this.dom.get('navItems');
        if (!items) return;

        items.forEach(item => {
            if (item.classList.contains('has-dropdown')) {
                const link = item.querySelector('.nav-link');
                
                item.addEventListener('mouseenter', () => {
                    this.eventsLayer.emit('navigation:requestMegaMenuOpen', { item });
                });

                item.addEventListener('mouseleave', () => {
                    this.eventsLayer.emit('navigation:requestMegaMenuClose', { item });
                });

                if (link) {
                    link.addEventListener('focusin', () => {
                        this.eventsLayer.emit('navigation:requestMegaMenuOpen', { item });
                    });
                }

                item.addEventListener('focusout', (e) => {
                    // check if focus left the entire nav-item
                    if (!item.contains(e.relatedTarget)) {
                        this.eventsLayer.emit('navigation:requestMegaMenuClose', { item });
                    }
                });
            }
        });
    }

    open(item) {
        if (!item) return;
        const link = item.querySelector('.nav-link');
        const placeholder = item.querySelector('.mega-menu-placeholder');
        if (link && placeholder) {
            link.setAttribute('aria-expanded', 'true');
            placeholder.setAttribute('aria-hidden', 'false');
            item.classList.add('dropdown-active');
        }
    }

    close(item) {
        if (!item) return;
        const link = item.querySelector('.nav-link');
        const placeholder = item.querySelector('.mega-menu-placeholder');
        if (link && placeholder) {
            link.setAttribute('aria-expanded', 'false');
            placeholder.setAttribute('aria-hidden', 'true');
            item.classList.remove('dropdown-active');
        }
    }

    destroy() {
        // Dynamic HTML will be removed
    }
}
