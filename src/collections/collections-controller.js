/**
 * MIRA JEWELLERS — COLLECTIONS MASTER CONTROLLER (PHASE 4 FINAL)
 * Orchestrates Config, State, Product Domain (Repository/Registry/Loader/Cards), View Renderer, and Router.
 */

import { COLLECTIONS_CONFIG } from './collections-config.js';
import { CollectionsState } from './collections-state.js';
import { CollectionsView } from './collections-view.js';
import { CollectionsMotion } from './collections-motion.js';
import { ProductDomain, ProductRepository, ProductRegistry } from '../product/index.js';

export class CollectionsController {
    static instance = null;

    static init(routerInstance) {
        if (!CollectionsController.instance) {
            CollectionsController.instance = new CollectionsController(routerInstance);
        }
        return CollectionsController.instance;
    }

    constructor(routerInstance) {
        this.router = routerInstance;
        this.config = COLLECTIONS_CONFIG;
        this.state = CollectionsState.getInstance();
        this.motion = new CollectionsMotion();
        this.productDomain = ProductDomain.getInstance();
        this.repository = new ProductRepository();
        this.registry = ProductRegistry.getInstance();

        this.setupRoutes();
        this.bindEvents();

        if (Array.isArray(this.config.products)) {
            this.registry.register(this.config.products);
        }
    }

    /**
     * Declaratively registers all collection routes with the router engine.
     */
    setupRoutes() {
        if (!this.router || typeof this.router.registerRoute !== 'function') {
            console.warn('CollectionsController: Router instance not available for dynamic route registration.');
            return;
        }

        // 1. Landing Page (/collections)
        this.router.registerRoute('/collections', {
            title: this.config.landing.title,
            description: this.config.landing.heroDescription,
            keywords: 'jewellery collections, bridal gold, diamond solitaires, fine gold',
            breadcrumb: 'Collections'
        }, () => this.renderLandingPage());

        // 2. All Collection Categories (Config driven)
        this.config.categories.forEach(cat => {
            const routesToRegister = [cat.route, ...(cat.alternateRoutes || [])];

            routesToRegister.forEach(routePath => {
                this.router.registerRoute(routePath, {
                    title: cat.meta.title,
                    description: cat.meta.description,
                    keywords: cat.meta.keywords,
                    breadcrumb: cat.title
                }, () => this.renderCategoryPage(cat.id));
            });
        });
    }

    /**
     * Render callback for the master Landing Page.
     */
    async renderLandingPage() {
        this.state.updateState({ activeCategoryId: 'all' });
        const allProductsResult = await this.repository.getAll();
        const html = CollectionsView.renderLanding(
            this.config,
            this.config.categories,
            allProductsResult.data,
            this.state.getState()
        );

        requestAnimationFrame(() => {
            const outlet = document.getElementById('router-outlet');
            if (outlet) {
                this.motion.initView(outlet);
                this.bindUIInteractions(outlet);
            }
        });

        return html;
    }

    /**
     * Render callback for individual category pages.
     */
    async renderCategoryPage(categoryId) {
        const category = this.config.categories.find(c => c.id === categoryId) || this.config.categories[0];
        this.state.updateState({ activeCategoryId: category.id });

        const filteredProducts = await this.getFilteredAndSortedProducts(category.id);
        const html = CollectionsView.renderCategoryPage(
            category,
            filteredProducts,
            this.config.categories,
            this.state.getState()
        );

        requestAnimationFrame(() => {
            const outlet = document.getElementById('router-outlet');
            if (outlet) {
                this.motion.initView(outlet);
                this.bindUIInteractions(outlet);
            }
        });

        return html;
    }

    /**
     * Filters and sorts products via Product Repository & Domain.
     */
    async getFilteredAndSortedProducts(categoryId) {
        const state = this.state.getState();
        
        // Query Product Registry & Repository
        let list = categoryId && categoryId !== 'all'
            ? this.registry.getByCategory(categoryId)
            : this.registry.getAll();

        // Fallback to Config products if registry is empty
        if (!list || list.length === 0) {
            list = this.config.products.filter(p => categoryId === 'all' || p.categoryId === categoryId);
        }

        // Apply metal filter
        if (state.filters.metal && state.filters.metal !== 'all') {
            list = this.repository.filter(list, { metal: state.filters.metal });
        }

        // Apply sort
        const sortMap = {
            'price-low': 'price-asc',
            'price-high': 'price-desc',
            'newest': 'newest',
            'popular': 'featured'
        };
        list = this.repository.sort(list, sortMap[state.sortBy] || 'featured');

        return list;
    }

    /**
     * Binds DOM interaction delegation for quick view, wishlist, filters, and modals.
     */
    bindUIInteractions(container) {
        if (!container) return;

        // Metal filter change
        const metalSelect = container.querySelector('[data-action="filter-metal"]');
        if (metalSelect) {
            metalSelect.addEventListener('change', (e) => {
                const metal = e.target.value;
                const currentFilters = this.state.getState().filters;
                this.state.updateState({ filters: { ...currentFilters, metal } });
                this.refreshActiveCategoryView();
            });
        }

        // Sort change
        const sortSelect = container.querySelector('[data-action="sort-change"]');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                const sortBy = e.target.value;
                this.state.updateState({ sortBy });
                this.refreshActiveCategoryView();
            });
        }

        // Reset filters button
        const resetBtns = container.querySelectorAll('[data-action="reset-filters"]');
        resetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.state.resetFilters();
                this.refreshActiveCategoryView();
            });
        });

        // Filter chip removal
        const chipBtns = container.querySelectorAll('[data-action="remove-chip"]');
        chipBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const key = btn.dataset.filterKey;
                const filters = { ...this.state.getState().filters };
                if (key && filters[key]) {
                    filters[key] = 'all';
                    this.state.updateState({ filters });
                    this.refreshActiveCategoryView();
                }
            });
        });

        // Click Delegation for Wishlist, Quick View, and Scroll indicator
        container.addEventListener('click', (e) => {
            // Scroll indicator click
            const scrollInd = e.target.closest('[data-action="scroll-indicator"]');
            if (scrollInd) {
                const showcaseSection = container.querySelector('.collections-showcase-section');
                if (showcaseSection) {
                    showcaseSection.scrollIntoView({ behavior: 'smooth' });
                }
            }

            // Wishlist Toggle
            const wishlistBtn = e.target.closest('[data-action="wishlist"]');
            if (wishlistBtn) {
                e.preventDefault();
                e.stopPropagation();
                const prodId = wishlistBtn.dataset.productId;
                const nowWishlisted = this.state.toggleWishlist(prodId);
                
                wishlistBtn.classList.toggle('is-active', nowWishlisted);
                wishlistBtn.setAttribute('aria-label', nowWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist');
                return;
            }

            // Quick View Modal
            const quickViewBtn = e.target.closest('[data-action="quickview"]');
            if (quickViewBtn) {
                e.preventDefault();
                e.stopPropagation();
                const prodId = quickViewBtn.dataset.productId;
                this.openQuickViewModal(prodId);
                return;
            }
        });
    }

    /**
     * Opens Quick View Modal for target product.
     */
    async openQuickViewModal(productId) {
        let product = this.registry.getById(productId) || this.registry.getBySlug(productId);
        if (!product) {
            product = this.config.products.find(p => p.id === productId);
        }
        if (!product) return;

        // Remove existing modal if any
        const existing = document.getElementById('quick-view-modal');
        if (existing) existing.remove();

        const modalHtml = CollectionsView.renderQuickViewModal(product);
        document.body.insertAdjacentHTML('beforeend', modalHtml);

        const modal = document.getElementById('quick-view-modal');
        if (modal) {
            requestAnimationFrame(() => modal.classList.add('is-visible'));

            const closeBtn = modal.querySelector('[data-action="close-quick-view"]');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    modal.classList.remove('is-visible');
                    setTimeout(() => modal.remove(), 300);
                });
            }

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('is-visible');
                    setTimeout(() => modal.remove(), 300);
                }
            });
        }
    }

    /**
     * Refresh view when state changes (e.g. filters or sort).
     */
    async refreshActiveCategoryView() {
        const activeCatId = this.state.getState().activeCategoryId;
        const outlet = document.getElementById('router-outlet');
        if (!outlet) return;

        if (activeCatId === 'all') {
            const html = await this.renderLandingPage();
            outlet.innerHTML = html;
        } else {
            const html = await this.renderCategoryPage(activeCatId);
            outlet.innerHTML = html;
        }
    }

    /**
     * General global event binding.
     */
    bindEvents() {
        this.state.subscribe((state) => {
            // Reactive state listener
        });
    }
}
