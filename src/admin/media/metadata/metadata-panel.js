/**
 * MIRA JEWELLERS — MEDIA METADATA SIDEBAR
 * Sprint 6.6 — Alt-text fields & file metadata sidebar
 */

import { MediaUtils } from '../utilities/media-utils.js';
import { MediaService } from '../services/media-service.js';

class MetadataPanel {
    /**
     * @param {HTMLElement} container — Mount target
     * @param {Function} onMetadataUpdated — Callback on change save completions
     * @param {Function} onAssetDeleted — Callback on file removal completions
     */
    constructor(container, onMetadataUpdated, onAssetDeleted) {
        this.container = container;
        this.onMetadataUpdated = onMetadataUpdated;
        this.onAssetDeleted = onAssetDeleted;

        this._mediaService = MediaService.getInstance();
        this._listeners = [];
        this._activeAsset = null;
    }

    setAsset(asset) {
        this._activeAsset = asset;
        this.render();
    }

    render() {
        this.destroy();

        if (!this._activeAsset) {
            this._renderPlaceholder();
            return;
        }

        const asset = this._activeAsset;
        const sizeStr = MediaUtils.formatBytes(asset.size);
        const folders = this._mediaService.getFolders().filter(f => f.id !== asset.folderId);
        const isVideo = asset.type.startsWith('video/');

        this.container.innerHTML = `
            <div class="admin-metadata-panel animate-fade-in" role="complementary" aria-label="Media Asset Details">
                <div class="admin-metadata-panel__header">
                    <h3 class="admin-metadata-title">Asset Details</h3>
                    <button type="button" class="admin-meta-fav-btn ${asset.favorite ? 'active' : ''}" id="meta-fav-btn" aria-label="Favorite Asset">
                        ${asset.favorite ? '&starf;' : '&star;'}
                    </button>
                </div>

                <div class="admin-metadata-panel__body">
                    <!-- Preview Card -->
                    <div class="admin-meta-preview-wrap">
                        ${isVideo 
                            ? `<video src="${asset.url}" muted controls></video>`
                            : `<img src="${asset.url}" alt="${asset.alt || asset.name}" />`
                        }
                    </div>

                    <!-- Metrics Details -->
                    <div class="admin-meta-details-list">
                        <div class="admin-meta-detail-row">
                            <span class="label">Filename</span>
                            <span class="value font-medium" id="meta-filename-display" title="${asset.name}">${asset.name}</span>
                        </div>
                        <div class="admin-meta-detail-row">
                            <span class="label">Dimensions</span>
                            <span class="value">${asset.dimensions || 'N/A'}</span>
                        </div>
                        <div class="admin-meta-detail-row">
                            <span class="label">File Size</span>
                            <span class="value">${sizeStr}</span>
                        </div>
                        <div class="admin-meta-detail-row">
                            <span class="label">Format</span>
                            <span class="value">${asset.extension.toUpperCase()} (${asset.type})</span>
                        </div>
                        <div class="admin-meta-detail-row">
                            <span class="label">Uploaded</span>
                            <span class="value">${asset.date}</span>
                        </div>
                    </div>

                    <!-- Editable Fields Form -->
                    <form class="admin-meta-form" id="meta-form">
                        <div class="admin-form-group">
                            <label for="meta-alt-text">Alt Text (Accessibility)</label>
                            <input type="text" id="meta-alt-text" class="admin-input" value="${asset.alt || ''}" placeholder="Describe the image content..." />
                        </div>
                        <div class="admin-form-group">
                            <label for="meta-seo-title">SEO Title</label>
                            <input type="text" id="meta-seo-title" class="admin-input" value="${asset.seoTitle || ''}" placeholder="SEO Title tag..." />
                        </div>
                        <div class="admin-form-group">
                            <label for="meta-seo-desc">SEO Description</label>
                            <textarea id="meta-seo-desc" class="admin-input" rows="3" placeholder="Search engine snippet...">${asset.seoDescription || ''}</textarea>
                        </div>
                        
                        <div class="admin-meta-form-actions">
                            <button type="button" class="admin-btn admin-btn--mini admin-btn--outline" id="meta-save-btn">Save Changes</button>
                        </div>
                    </form>

                    <!-- Operations Row -->
                    <div class="admin-meta-operations">
                        <h4 class="admin-ops-subtitle">Operations</h4>
                        
                        <div class="admin-meta-ops-buttons">
                            <!-- Move to folder selector -->
                            <div class="admin-form-group" style="margin-bottom: 12px; width: 100%;">
                                <label for="move-folder-select">Move Folder</label>
                                <select id="move-folder-select" class="admin-select" style="width: 100%;">
                                    <option value="">Choose directory...</option>
                                    <option value="root">Home Directory</option>
                                    ${folders.map(f => `<option value="${f.id}">${f.name}</option>`).join('')}
                                </select>
                            </div>

                            <div class="admin-meta-ops-danger-row">
                                <button type="button" class="admin-btn admin-btn--mini admin-btn--outline" id="meta-rename-btn">Rename</button>
                                <button type="button" class="admin-btn admin-btn--mini admin-btn-danger" id="meta-delete-btn">Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this._bindEvents();
    }

    destroy() {
        this._listeners.forEach(({ target, type, listener }) => {
            try {
                target.removeEventListener(type, listener);
            } catch (_) {}
        });
        this._listeners = [];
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

    _renderPlaceholder() {
        this.container.innerHTML = `
            <div class="admin-metadata-panel-placeholder" tabindex="0">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--admin-text-disabled)" stroke-width="1.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <p>Select a file to inspect metadata details, alt attributes, and action parameters.</p>
            </div>
        `;
    }

    _bindEvents() {
        const asset = this._activeAsset;
        if (!asset) return;

        // Favorite click
        const favBtn = this.container.querySelector('#meta-fav-btn');
        if (favBtn) {
            this._addTrackedListener(favBtn, 'click', () => {
                this._mediaService.toggleFavorite(asset.id);
                this.render();
                if (this.onMetadataUpdated) this.onMetadataUpdated();
            });
        }

        // Save metadata changes
        const saveBtn = this.container.querySelector('#meta-save-btn');
        if (saveBtn) {
            this._addTrackedListener(saveBtn, 'click', () => {
                const alt = this.container.querySelector('#meta-alt-text').value;
                const seoTitle = this.container.querySelector('#meta-seo-title').value;
                const seoDesc = this.container.querySelector('#meta-seo-desc').value;

                this._mediaService.updateMetadata(asset.id, alt, seoTitle, seoDesc);
                if (this.onMetadataUpdated) this.onMetadataUpdated();
                
                // Show floating save confirmation
                alert('Metadata changes saved successfully.');
            });
        }

        // Rename button
        const renameBtn = this.container.querySelector('#meta-rename-btn');
        if (renameBtn) {
            this._addTrackedListener(renameBtn, 'click', () => {
                const newName = prompt('Enter new filename:', asset.name);
                if (newName && newName.trim() && newName.trim() !== asset.name) {
                    this._mediaService.renameAsset(asset.id, newName.trim());
                    asset.name = newName.trim();
                    this.render();
                    if (this.onMetadataUpdated) this.onMetadataUpdated();
                }
            });
        }

        // Delete button
        const deleteBtn = this.container.querySelector('#meta-delete-btn');
        if (deleteBtn) {
            this._addTrackedListener(deleteBtn, 'click', () => {
                if (confirm(`Are you sure you want to permanently delete "${asset.name}"?`)) {
                    this._mediaService.deleteAsset(asset.id);
                    this._activeAsset = null;
                    this.render();
                    if (this.onAssetDeleted) this.onAssetDeleted();
                }
            });
        }

        // Move Folder selection
        const moveSelect = this.container.querySelector('#move-folder-select');
        if (moveSelect) {
            this._addTrackedListener(moveSelect, 'change', (e) => {
                const folderId = e.target.value;
                if (!folderId) return;

                const targetFolderId = folderId === 'root' ? null : folderId;
                this._mediaService.moveAsset(asset.id, targetFolderId);
                this._activeAsset = null;
                this.render();
                if (this.onAssetDeleted) this.onAssetDeleted();
            });
        }
    }
}

export { MetadataPanel };
