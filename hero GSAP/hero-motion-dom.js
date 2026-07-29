/**
 * MIRA JEWELLERS — HERO MOTION DOM LAYER
 * Phase 02 — Production Foundation
 *
 * This layer is strictly an architectural DOM abstraction for GSAP.
 * It caches, validates, and logically groups nodes.
 * It contains NO animation, NO state, and NO application logic.
 */

export class HeroMotionDOM {
    static instances = new WeakMap();

    /**
     * Factory pattern to ensure single instantiation per root node.
     * @param {HTMLElement} root - The .site-hero container.
     */
    static init(root) {
        if (!root) {
            console.warn('HeroMotionDOM: Root element missing.');
            return null;
        }

        if (this.instances.has(root)) {
            return this.instances.get(root);
        }

        const instance = new HeroMotionDOM(root);
        if (instance.validate()) {
            this.instances.set(root, instance);
            return instance;
        }

        return null;
    }

    constructor(root) {
        this.root = root;
        this.cache = {};
        this.groups = {};

        this._cacheDOM();
        this._buildGroups();
    }

    // -------------------------------------------------------------------------
    // 1. DOM CACHING
    // -------------------------------------------------------------------------

    _cacheDOM() {
        // Critical Nodes
        this.cache.container = this.root.querySelector('.site-hero__container');
        this.cache.contentWrapper = this.root.querySelector('.site-hero__content');
        this.cache.headline = this.root.querySelector('.site-hero__headline');
        this.cache.mediaWrapper = this.root.querySelector('.site-hero__media');
        this.cache.ctaGroup = this.root.querySelector('.site-hero__cta-group');

        // Media Specifics
        this.cache.picture = this.root.querySelector('picture');
        this.cache.image = this.root.querySelector('.site-hero__media img');
        this.cache.video = this.root.querySelector('.site-hero__media video'); // May be null

        // Overlays
        this.cache.overlay = this.root.querySelector('.site-hero__overlay');
        this.cache.gradient = this.root.querySelector('.site-hero__gradient');
        this.cache.noise = this.root.querySelector('.site-hero__noise'); // Future
        this.cache.reflection = this.root.querySelector('.site-hero__reflection'); // Future

        // Content
        this.cache.paragraph = this.root.querySelector('.site-hero__paragraph');
        this.cache.ctaPrimary = this.root.querySelector('.site-hero__cta--primary');
        this.cache.ctaSecondary = this.root.querySelector('.site-hero__cta--secondary');

        // Trust & Accessories
        this.cache.trustBar = this.root.querySelector('.site-hero__trust-bar');
        this.cache.trustIcon = this.root.querySelector('.site-hero__trust-icon');
        this.cache.scrollIndicator = this.root.querySelector('.site-hero__scroll-indicator');
        this.cache.campaignBadge = this.root.querySelector('.site-hero__campaign-badge'); // CMS injected

        // Future Expansion Slots
        this.cache.futureParticles = this.root.querySelector('.site-hero__particles');
        this.cache.futureDust = this.root.querySelector('.site-hero__dust');
        this.cache.futureAmbient = this.root.querySelector('.site-hero__ambient');
        this.cache.futureGlow = this.root.querySelector('.site-hero__glow');
    }

    // -------------------------------------------------------------------------
    // 2. LOGICAL GROUPING
    // -------------------------------------------------------------------------

    _buildGroups() {
        // Create isolated arrays/objects representing animation targets
        this.groups.media = Object.freeze({
            wrapper: this.cache.mediaWrapper,
            image: this.cache.image,
            video: this.cache.video,
            picture: this.cache.picture
        });

        this.groups.content = Object.freeze({
            wrapper: this.cache.contentWrapper,
            headline: this.cache.headline,
            paragraph: this.cache.paragraph,
            ctaGroup: this.cache.ctaGroup,
            ctaPrimary: this.cache.ctaPrimary,
            ctaSecondary: this.cache.ctaSecondary,
            trustBar: this.cache.trustBar,
            trustIcon: this.cache.trustIcon,
            scrollIndicator: this.cache.scrollIndicator,
            campaignBadge: this.cache.campaignBadge
        });

        this.groups.overlay = Object.freeze({
            base: this.cache.overlay,
            gradient: this.cache.gradient,
            noise: this.cache.noise,
            reflection: this.cache.reflection,
            ambient: this.cache.futureAmbient
        });

        this.groups.future = Object.freeze({
            particles: this.cache.futureParticles,
            dust: this.cache.futureDust,
            glow: this.cache.futureGlow
        });
    }

    // -------------------------------------------------------------------------
    // 3. VALIDATION
    // -------------------------------------------------------------------------

    validate() {
        const criticalMissing = [];

        if (!this.root) criticalMissing.push('Root Node');
        if (!this.cache.contentWrapper) criticalMissing.push('Content Wrapper');
        if (!this.cache.headline) criticalMissing.push('Headline');
        if (!this.cache.mediaWrapper) criticalMissing.push('Media Wrapper');
        if (!this.cache.ctaGroup) criticalMissing.push('CTA Group');

        if (criticalMissing.length > 0) {
            console.error(`HeroMotionDOM Validation Failed. Missing critical nodes: ${criticalMissing.join(', ')}`);
            return false;
        }

        return true; // Optional nodes silently resolve to null
    }

    // -------------------------------------------------------------------------
    // 4. PUBLIC API
    // -------------------------------------------------------------------------

    /**
     * Refreshes the DOM cache. Useful if CMS hot-swaps Hero content.
     */
    refresh() {
        this._cacheDOM();
        this._buildGroups();
    }

    /**
     * Retrieve a specific node by key.
     */
    getElement(key) {
        return this.cache[key] || null;
    }

    /**
     * Retrieve a full logical group (Media, Content, Overlay, Future).
     */
    getGroup(groupName) {
        return this.groups[groupName] || null;
    }

    getMedia() {
        return this.groups.media;
    }

    getContent() {
        return this.groups.content;
    }

    getCTA() {
        return Object.freeze({
            group: this.cache.ctaGroup,
            primary: this.cache.ctaPrimary,
            secondary: this.cache.ctaSecondary
        });
    }

    getOverlay() {
        return this.groups.overlay;
    }

    getFuture() {
        return this.groups.future;
    }

    /**
     * Nullify references to prevent memory leaks during SPA navigation.
     */
    destroy() {
        this.cache = {};
        this.groups = {};
        HeroMotionDOM.instances.delete(this.root);
    }
}
