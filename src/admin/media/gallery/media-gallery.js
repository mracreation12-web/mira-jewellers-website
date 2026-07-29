/**
 * MIRA JEWELLERS — MEDIA GALLERY WIDGET
 * Sprint 6.6 — Responsive Grid Gallery with Lazy Loading
 */

import { MediaUtils } from '../utilities/media-utils.js';

class MediaGallery {
    /**
     * @param {HTMLElement} container — Mount target
     * @param {Object} callbacks — { onAssetSelect, onAssetDoubleSelect }
     */
    constructor(container, { onAssetSelect, onAssetDoubleSelect }) {
        this.container = container;
        this.onAssetSelect = onAssetSelect;
        this.onAssetDoubleSelect = onAssetDoubleSelect;

        this._layout = 'grid'; // 'grid' | 'list'
        this._selectedIds = new Set();
        this._listeners = [];
        this._observer = null;
    }

    setLayout(mode) {
        if (mode === 'grid' || mode === 'list') {
            this._layout = mode;
        }
    }

    setSelected(idsArray) {
        this._selectedIds = new Set(idsArray);
    }

    getSelectedIds() {
        return Array.from(this._selectedIds);
    }

    clearSelection() {
        this._selectedIds.clear();
        this.container.querySelectorAll('.admin-media-card').forEach(el => el.classList.remove('selected'));
        this.container.querySelectorAll('.admin-media-checkbox').forEach(chk => chk.checked = false);
    }

    render(assets, state = 'live') {
        this.destroy();

        if (state === 'loading') {
            this._renderSkeletons();
            return;
        }

        if (assets.length === 0) {
            this._renderEmpty();
            return;
        }

        const viewClass = this._layout === 'list' ? 'admin-media-list-view' : 'admin-media-grid-view';

        this.container.innerHTML = `
            <div class="${viewClass}" role="listbox" aria-label="Media items grid" aria-multiselectable="true">
                ${assets.map(asset => this._generateAssetCardHtml(asset)).join('')}
            </div>
        `;

        this._bindEvents(assets);
        this._setupLazyLoading();
    }

    destroy() {
        this._listeners.forEach(({ target, type, listener }) => {
            try {
                target.removeEventListener(type, listener);
            } catch (_) {}
        });
        this._listeners = [];

        if (this._observer) {
            this._observer.disconnect();
            this._observer = null;
        }
        this.container.innerHTML = '';
    }

    _addTrackedListener(target, type, listener) {
        if (!target) return;
        target.addEventListener(type, listener);
        this._listeners.push({ target, type, listener });

        if (type === 'click' && target.getAttribute('tabindex') !== '-1') {
            const keyListener = (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    listener(e);
                }
            };
            target.addEventListener('keydown', keyListener);
            this._listeners.push({ target, type: 'keydown', listener: keyListener });
        }
    }

    _renderSkeletons() {
        const skeletonHtml = Array(6).fill(0).map(() => `
            <div class="admin-media-card-skeleton" aria-busy="true">
                <div class="admin-skeleton admin-skeleton--graph" style="height: 120px;"></div>
                <div class="admin-skeleton" style="width: 70%; height: 12px; margin-top: 10px; border-radius: 4px;"></div>
                <div class="admin-skeleton" style="width: 40%; height: 8px; margin-top: 6px; border-radius: 4px;"></div>
            </div>
        `).join('');

        const viewClass = this._layout === 'list' ? 'admin-media-list-view' : 'admin-media-grid-view';
        this.container.innerHTML = `<div class="${viewClass}">${skeletonHtml}</div>`;
    }

    _renderEmpty() {
        this.container.innerHTML = `
            <div class="admin-empty-state" tabindex="0">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="var(--admin-text-disabled)" stroke-width="1.5" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <h3 class="admin-empty-state__title">No media files found</h3>
                <p class="admin-empty-state__desc">This folder is empty. Drag and drop files above to populate.</p>
            </div>
        `;
    }

    _generateAssetCardHtml(asset) {
        const isSelected = this._selectedIds.has(asset.id);
        const selectedClass = isSelected ? 'selected' : '';
        const chkAttribute = isSelected ? 'checked' : '';

        const sizeStr = MediaUtils.formatBytes(asset.size);
        const isVideo = asset.type.startsWith('video/');

        let mediaPreview = '';
        if (isVideo) {
            mediaPreview = `
                <div class="admin-media-card__video-wrap">
                    <video class="admin-media-lazy" data-src="${asset.url}" muted playsinline></video>
                    <div class="admin-media-card__play-badge">
                        <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                    </div>
                </div>
            `;
        } else {
            mediaPreview = `
                <img class="admin-media-lazy" src="" data-src="${asset.url}" alt="${asset.alt || asset.name}" />
            `;
        }

        const favClass = asset.favorite ? 'active' : '';

        return `
            <div class="admin-media-card ${selectedClass} animate-fade-in" data-id="${asset.id}" role="option" aria-selected="${isSelected ? 'true' : 'false'}" tabindex="0">
                <div class="admin-media-card__check-container">
                    <input type="checkbox" class="admin-media-checkbox" data-chk-id="${asset.id}" ${chkAttribute} tabindex="-1" />
                </div>
                <div class="admin-media-card__preview">
                    ${mediaPreview}
                </div>
                <div class="admin-media-card__meta">
                    <span class="admin-media-card__name" title="${asset.name}">${asset.name}</span>
                    <div class="admin-media-card__submeta">
                        <span>${asset.extension.toUpperCase()} &bull; ${sizeStr}</span>
                        <span class="admin-media-card__fav-indicator ${favClass}">&hearts;</span>
                    </div>
                </div>
            </div>
        `;
    }

    _bindEvents(assets) {
        const cards = this.container.querySelectorAll('.admin-media-card');
        
        cards.forEach(card => {
            const id = card.dataset.id;
            const asset = assets.find(a => a.id === id);

            // Left Click selects and loads metadata panel
            this._addTrackedListener(card, 'click', (e) => {
                if (e.target.classList.contains('admin-media-checkbox')) {
                    this._toggleCheckboxSelection(id, e.target);
                    return;
                }
                
                // Bulk select if shift/cmd is held
                if (e.shiftKey || e.metaKey || e.ctrlKey) {
                    this._toggleSingleSelection(id, card);
                } else {
                    this._setExclusiveSelection(id, card);
                }

                if (this.onAssetSelect && asset) {
                    this.onAssetSelect(asset);
                }
            });

            // Double Click opens full preview modal
            this._addTrackedListener(card, 'dblclick', () => {
                if (this.onAssetDoubleSelect && asset) {
                    this.onAssetDoubleSelect(asset);
                }
            });
        });
    }

    _setupLazyLoading() {
        if (!('IntersectionObserver' in window)) {
            // Fallback load everything if observer is not present
            this.container.querySelectorAll('.admin-media-lazy').forEach(el => {
                el.src = el.dataset.src;
            });
            return;
        }

        this._observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    
                    if (el.tagName === 'IMG') {
                        el.src = el.dataset.src;
                    } else if (el.tagName === 'VIDEO') {
                        el.src = el.dataset.src;
                    }

                    el.classList.add('loaded');
                    this._observer.unobserve(el);
                }
            });
        }, { rootMargin: '50px 0px', threshold: 0.01 });

        this.container.querySelectorAll('.admin-media-lazy').forEach(el => {
            this._observer.observe(el);
        });
    }

    _toggleCheckboxSelection(id, checkbox) {
        const card = this.container.querySelector(`.admin-media-card[data-id="${id}"]`);
        if (checkbox.checked) {
            this._selectedIds.add(id);
            if (card) {
                card.classList.add('selected');
                card.setAttribute('aria-selected', 'true');
            }
        } else {
            this._selectedIds.delete(id);
            if (card) {
                card.classList.remove('selected');
                card.setAttribute('aria-selected', 'false');
            }
        }
    }

    _toggleSingleSelection(id, card) {
        const checkbox = card.querySelector('.admin-media-checkbox');
        if (this._selectedIds.has(id)) {
            this._selectedIds.delete(id);
            card.classList.remove('selected');
            card.setAttribute('aria-selected', 'false');
            if (checkbox) checkbox.checked = false;
        } else {
            this._selectedIds.add(id);
            card.classList.add('selected');
            card.setAttribute('aria-selected', 'true');
            if (checkbox) checkbox.checked = true;
        }
    }

    _setExclusiveSelection(id, card) {
        this.clearSelection();
        this._selectedIds.add(id);
        card.classList.add('selected');
        card.setAttribute('aria-selected', 'true');
        const checkbox = card.querySelector('.admin-media-checkbox');
        if (checkbox) checkbox.checked = true;
    }
}

export { MediaGallery };
