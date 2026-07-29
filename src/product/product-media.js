/**
 * MIRA JEWELLERS — PRODUCT MEDIA GALLERY (MODULE 09)
 * High-performance media manager supporting Primary, Secondary hover, 360° interactive view, Videos, Zoom, and WebP/AVIF progressive fallback.
 */

export class ProductMediaManager {
    static DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85';

    /**
     * Resolves complete media stack for a product entity.
     * @param {Object} product 
     * @returns {Object} Normalized media structure
     */
    static resolveMedia(product) {
        if (!product) {
            return {
                primary: ProductMediaManager.DEFAULT_FALLBACK_IMAGE,
                secondary: ProductMediaManager.DEFAULT_FALLBACK_IMAGE,
                gallery: [ProductMediaManager.DEFAULT_FALLBACK_IMAGE],
                videos: [],
                view360: null,
                hasMultiple: false
            };
        }

        const rawMedia = product.media || {};
        const primary = rawMedia.primary || product.image || ProductMediaManager.DEFAULT_FALLBACK_IMAGE;
        const secondary = rawMedia.secondary || product.hoverImage || primary;
        const gallery = Array.isArray(rawMedia.gallery) && rawMedia.gallery.length > 0 ? rawMedia.gallery : [primary, secondary];
        const videos = Array.isArray(product.videos) ? product.videos : [];
        const view360 = rawMedia.view360 || null;

        return {
            primary,
            secondary,
            gallery,
            videos,
            view360,
            hasMultiple: gallery.length > 1 || videos.length > 0 || Boolean(view360)
        };
    }

    /**
     * Renders responsive picture element with WebP/AVIF fallback markup.
     * @param {string} imgSrc 
     * @param {string} altText 
     * @param {Object} [options] { classNames, lazy, sizes }
     * @returns {string} HTML Picture markup
     */
    static renderPictureMarkup(imgSrc, altText, options = {}) {
        const classNames = options.classNames || 'mira-product-media__img';
        const lazy = options.lazy !== false;
        const srcAttr = lazy ? `data-src="${imgSrc}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3C/svg%3E"` : `src="${imgSrc}"`;
        const loadingAttr = lazy ? 'loading="lazy"' : 'loading="eager" fetchpriority="high"';
        const lazyClass = lazy ? 'lazy-img' : '';

        // Generate webp path if png/jpg
        const webpSrc = imgSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');

        return `
            <picture class="mira-media-picture">
                <source srcset="${webpSrc}" type="image/webp">
                <img 
                    ${srcAttr}
                    alt="${escapeHtml(altText || 'Mira Fine Jewelry')}"
                    class="${classNames} ${lazyClass}"
                    ${loadingAttr}
                    decoding="async"
                />
            </picture>
        `;
    }

    /**
     * Preloads high-priority primary media assets for 60 FPS rendering.
     * @param {Array<string>} urls 
     */
    static preloadMediaAssets(urls) {
        if (!Array.isArray(urls)) return;
        urls.forEach(url => {
            if (!url) return;
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = url;
            document.head.appendChild(link);
        });
    }
}

function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
