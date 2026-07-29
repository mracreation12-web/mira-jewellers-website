/**
 * MIRA JEWELLERS — FULLSCREEN MEDIA PREVIEW MODAL
 * Sprint 6.6 — Fullscreen Preview modal & zoom operations
 */

import { MediaUtils } from '../utilities/media-utils.js';

class MediaPreviewDialog {
    /**
     * @param {Object} callbacks — { onAssetDeleted }
     */
    constructor(callbacks = {}) {
        this.onAssetDeleted = callbacks.onAssetDeleted;
        this._listeners = [];
        this._zoomLevel = 1.0;
        this.dialogEl = null;
    }

    open(asset) {
        this.close();

        // Create modal container
        this.dialogEl = document.createElement('div');
        this.dialogEl.className = 'admin-media-preview-overlay animate-fade-in';
        this.dialogEl.setAttribute('role', 'dialog');
        this.dialogEl.setAttribute('aria-modal', 'true');
        this.dialogEl.setAttribute('aria-label', `Media Preview: ${asset.name}`);
        this.dialogEl.setAttribute('tabindex', '-1');

        const sizeStr = MediaUtils.formatBytes(asset.size);
        const isVideo = asset.type.startsWith('video/');

        this.dialogEl.innerHTML = `
            <div class="admin-preview-dialog-container">
                <!-- Header Toolbar -->
                <div class="admin-preview-toolbar">
                    <div class="admin-preview-toolbar__left">
                        <span class="admin-preview-title" title="${asset.name}">${asset.name}</span>
                        <span class="admin-preview-subtitle">${asset.dimensions} &bull; ${sizeStr}</span>
                    </div>
                    <div class="admin-preview-toolbar__right">
                        ${!isVideo ? `
                            <button type="button" class="admin-preview-tool-btn" id="zoom-out-btn" aria-label="Zoom Out">-</button>
                            <span class="admin-zoom-indicator" id="zoom-val">100%</span>
                            <button type="button" class="admin-preview-tool-btn" id="zoom-in-btn" aria-label="Zoom In">+</button>
                        ` : ''}
                        <button type="button" class="admin-preview-tool-btn" id="copy-link-btn" aria-label="Copy File Link">Copy Link</button>
                        <button type="button" class="admin-preview-tool-btn" id="download-btn" aria-label="Download File">Download</button>
                        <button type="button" class="admin-preview-close" id="preview-close-btn" aria-label="Close Preview">&times;</button>
                    </div>
                </div>

                <!-- Preview Area -->
                <div class="admin-preview-viewport" id="preview-viewport">
                    <div class="admin-preview-zoom-container" id="zoom-target" style="transform: scale(1);">
                        ${isVideo 
                            ? `<video src="${asset.url}" autoplay loop muted controls class="admin-preview-video"></video>`
                            : `<img src="${asset.url}" alt="${asset.alt || asset.name}" class="admin-preview-img" />`
                        }
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(this.dialogEl);
        this.dialogEl.focus();

        this._bindEvents();
    }

    close() {
        this._listeners.forEach(({ target, type, listener }) => {
            try {
                target.removeEventListener(type, listener);
            } catch (_) {}
        });
        this._listeners = [];

        if (this.dialogEl) {
            this.dialogEl.remove();
            this.dialogEl = null;
        }
        this._zoomLevel = 1.0;
    }

    _addTrackedListener(target, type, listener) {
        if (!target) return;
        target.addEventListener(type, listener);
        this._listeners.push({ target, type, listener });
    }

    _bindEvents() {
        if (!this.dialogEl) return;

        const closeBtn = this.dialogEl.querySelector('#preview-close-btn');
        const overlay = this.dialogEl;
        const viewport = this.dialogEl.querySelector('#preview-viewport');

        // Close on click close button
        if (closeBtn) {
            this._addTrackedListener(closeBtn, 'click', () => this.close());
        }

        // Close on backdrop overlay click
        if (viewport) {
            this._addTrackedListener(viewport, 'click', (e) => {
                if (e.target === viewport) {
                    this.close();
                }
            });
        }

        // Keyboard navigation: Escape to close
        this._addTrackedListener(window, 'keydown', (e) => {
            if (e.key === 'Escape') {
                this.close();
            }
        });

        // Zoom Operations
        const zoomIn = this.dialogEl.querySelector('#zoom-in-btn');
        const zoomOut = this.dialogEl.querySelector('#zoom-out-btn');
        const target = this.dialogEl.querySelector('#zoom-target');
        const zoomVal = this.dialogEl.querySelector('#zoom-val');

        if (zoomIn && zoomOut && target && zoomVal) {
            this._addTrackedListener(zoomIn, 'click', () => {
                this._zoomLevel = Math.min(this._zoomLevel + 0.25, 3.0);
                this._applyZoom(target, zoomVal);
            });

            this._addTrackedListener(zoomOut, 'click', () => {
                this._zoomLevel = Math.max(this._zoomLevel - 0.25, 0.5);
                this._applyZoom(target, zoomVal);
            });
        }

        // Action Placeholders: Copy link / Download
        const copyLink = this.dialogEl.querySelector('#copy-link-btn');
        if (copyLink) {
            this._addTrackedListener(copyLink, 'click', () => {
                alert('File URL link copied to clipboard placeholder (Sprint 6.7 integration target).');
            });
        }

        const download = this.dialogEl.querySelector('#download-btn');
        if (download) {
            this._addTrackedListener(download, 'click', () => {
                alert('Initiating download dialog placeholder (Sprint 6.7 integration target).');
            });
        }
    }

    _applyZoom(target, indicator) {
        target.style.transform = `scale(${this._zoomLevel})`;
        indicator.textContent = `${Math.floor(this._zoomLevel * 100)}%`;
    }
}

export { MediaPreviewDialog };
