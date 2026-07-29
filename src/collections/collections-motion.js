/**
 * MIRA JEWELLERS — COLLECTIONS MOTION & ANIMATION ENGINE
 * Handles GPU-accelerated micro-interactions, scroll reveals, and modal animations.
 */

export class CollectionsMotion {
    constructor() {
        this.observers = new Set();
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * Initializes scroll reveals and lazy image observers on a newly rendered collection view.
     */
    initView(container) {
        if (!container) return;

        this.setupIntersectionObserver(container);
        this.setupProductCardHoverEffects(container);
    }

    /**
     * Scroll reveal trigger for headers, cards, and sections.
     */
    setupIntersectionObserver(container) {
        if (typeof IntersectionObserver === 'undefined') return;

        const options = {
            root: null,
            rootMargin: '50px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        }, options);

        const targets = container.querySelectorAll('.collections-card-editorial, .product-card-item, .category-banner-card, .heritage-story-layout, .related-card');
        targets.forEach(el => observer.observe(el));

        this.observers.add(observer);
    }

    /**
     * GPU Accelerated hover motion for product card visual containers.
     */
    setupProductCardHoverEffects(container) {
        const cards = container.querySelectorAll('.product-card-item');
        cards.forEach(card => {
            const visual = card.querySelector('.product-card-visual');
            if (!visual) return;

            card.addEventListener('mouseenter', () => {
                if (this.isReducedMotion) return;
                visual.classList.add('hover-active');
            });

            card.addEventListener('mouseleave', () => {
                visual.classList.remove('hover-active');
            });
        });
    }

    /**
     * Animates modal dialog entrance.
     */
    animateModalOpen(modalEl) {
        if (!modalEl) return;
        modalEl.classList.add('visible');
        if (typeof gsap !== 'undefined' && !this.isReducedMotion) {
            const dialog = modalEl.querySelector('.quick-view-modal-dialog');
            if (dialog) {
                gsap.fromTo(dialog, 
                    { opacity: 0, y: 20, scale: 0.96 }, 
                    { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' }
                );
            }
        }
    }

    /**
     * Cleans up observers on teardown/route unmount.
     */
    destroy() {
        this.observers.forEach(obs => obs.disconnect());
        this.observers.clear();
    }
}
