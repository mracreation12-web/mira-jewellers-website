/**
 * MIRA JEWELLERS — MEDIA MANAGER COORDINATOR
 * Sprint 6.6 — Main Controller coordinating Library, Uploader, Gallery & Metadata Panel
 */

import { MediaLibrary } from '../library/media-library.js';
import { MediaUploader } from '../uploader/media-uploader.js';
import { MediaGallery } from '../gallery/media-gallery.js';
import { MetadataPanel } from '../metadata/metadata-panel.js';
import { MediaPreviewDialog } from '../preview/media-preview-dialog.js';
import { MediaService } from '../services/media-service.js';

class MediaManager {
    static _instance = null;

    static getInstance() {
        if (!MediaManager._instance) {
            MediaManager._instance = new MediaManager();
        }
        return MediaManager._instance;
    }

    constructor() {
        if (MediaManager._instance) {
            throw new Error('MediaManager is a singleton. Use getInstance().');
        }

        this._mediaService = MediaService.getInstance();
        this._previewDialog = new MediaPreviewDialog();

        // Components
        this._library = null;
        this._uploader = null;
        this._gallery = null;
        this._metadata = null;

        // Local state
        this._searchQuery = '';
        this._filterCategory = 'all';
        this._sortOption = 'date-desc';
        this._layoutMode = 'grid';

        this._mounted = false;
    }

    /**
     * Mount components inside page shell structure.
     * @param {HTMLElement} shell — Target injected page shell element
     */
    mount(shell) {
        if (this._mounted) return;
        if (!shell) return;

        // Inject high-fidelity layout grid skeleton for Media Management
        shell.innerHTML = `
            <div class="admin-media-layout-grid animate-fade-in">
                <!-- TOP HEADER: TITLE & SEARCH CONTROLS -->
                <div id="media-library-toolbar-mount"></div>

                <!-- LEFT SIDEBAR: FOLDERS TREE & STORAGE SUMMARY -->
                <div id="media-library-sidebar-mount"></div>

                <!-- CENTER WORKSPACE: DRAG & DROP UPLOADER & ASSETS GALLERY -->
                <div class="admin-media-workspace">
                    <div id="media-uploader-mount"></div>
                    
                    <div class="admin-media-gallery-section">
                        <div class="admin-media-gallery-header">
                            <h3 class="admin-workspace-subtitle" id="gallery-folder-title">Root Directory</h3>
                            <button type="button" class="admin-btn admin-btn--mini admin-btn--outline rbac-hidden" id="bulk-delete-btn" style="display: none;">Delete Selected</button>
                        </div>
                        <div id="media-gallery-mount"></div>
                    </div>
                </div>

                <!-- RIGHT SIDEBAR: METADATA DETAILS & FILE ACTIONS -->
                <div id="media-metadata-mount"></div>
            </div>
        `;

        this._initializeComponents(shell);
        this._refreshGallery();
        this._mounted = true;
    }

    /**
     * Teardown components and free listeners.
     */
    unmount() {
        if (!this._mounted) return;

        if (this._library) this._library.destroy();
        if (this._uploader) this._uploader.destroy();
        if (this._gallery) this._gallery.destroy();
        if (this._metadata) this._metadata.destroy();
        this._previewDialog.close();

        this._library = null;
        this._uploader = null;
        this._gallery = null;
        this._metadata = null;
        this._mounted = false;
    }

    _initializeComponents(shell) {
        // 1. Library sidebar & search toolbar
        const sidebarMount = shell.querySelector('#media-library-sidebar-mount');
        this._library = new MediaLibrary(sidebarMount, {
            onFolderChange: () => {
                this._updateFolderHeader();
                this._refreshGallery();
                if (this._metadata) this._metadata.setAsset(null); // Clear selected details on navigate
            },
            onSearch: (query) => {
                this._searchQuery = query;
                this._refreshGallery();
            },
            onFilterChange: (filter) => {
                this._filterCategory = filter;
                this._refreshGallery();
            },
            onSortChange: (sort) => {
                this._sortOption = sort;
                this._refreshGallery();
            },
            onLayoutChange: (layout) => {
                this._layoutMode = layout;
                if (this._gallery) {
                    this._gallery.setLayout(layout);
                    this._refreshGallery();
                }
            },
            onAddFolder: () => {
                // Refresh directory tree lists
                this._library.render();
            }
        });
        this._library.render();

        // 2. Drag & Drop uploader
        const uploaderMount = shell.querySelector('#media-uploader-mount');
        this._uploader = new MediaUploader(uploaderMount, () => {
            // Upload completed callback -> refresh assets
            this._refreshGallery();
            // Refresh counts in sidebar folders tree
            this._library.render();
        });
        this._uploader.render();

        // 3. Grid/List Gallery
        const galleryMount = shell.querySelector('#media-gallery-mount');
        this._gallery = new MediaGallery(galleryMount, {
            onAssetSelect: (asset) => {
                // Single asset selection -> render sidebar details
                if (this._metadata) this._metadata.setAsset(asset);
                this._updateBulkActions();
            },
            onAssetDoubleSelect: (asset) => {
                // Double click -> fullscreen preview
                this._previewDialog.open(asset);
            }
        });
        this._gallery.setLayout(this._layoutMode);

        // 4. Metadata sidebar panel
        const metadataMount = shell.querySelector('#media-metadata-mount');
        this._metadata = new MetadataPanel(metadataMount, 
            () => {
                // Save complete -> refresh gallery to apply alt text/names
                this._refreshGallery();
            },
            () => {
                // Delete or folder transfer complete -> refresh gallery and sidebar counts
                this._refreshGallery();
                this._library.render();
                this._updateBulkActions();
            }
        );
        this._metadata.render();

        // Bulk Actions button
        const bulkDeleteBtn = shell.querySelector('#bulk-delete-btn');
        if (bulkDeleteBtn) {
            bulkDeleteBtn.addEventListener('click', () => {
                const selectedIds = this._gallery.getSelectedIds();
                if (selectedIds.length > 0) {
                    if (confirm(`Are you sure you want to permanently delete these ${selectedIds.length} selected assets?`)) {
                        this._mediaService.deleteBulk(selectedIds);
                        this._gallery.clearSelection();
                        this._refreshGallery();
                        this._library.render();
                        this._updateBulkActions();
                        if (this._metadata) this._metadata.setAsset(null);
                    }
                }
            });
        }
    }

    _refreshGallery() {
        if (!this._gallery) return;

        // Transition gallery to loading
        this._gallery.render([], 'loading');

        setTimeout(() => {
            if (!this._gallery) return;
            const assets = this._mediaService.getAssets(this._searchQuery, this._filterCategory, this._sortOption);
            this._gallery.render(assets, 'live');
            this._updateBulkActions();
        }, 150);
    }

    _updateFolderHeader() {
        const folderTitle = document.getElementById('gallery-folder-title');
        if (!folderTitle) return;

        const currentFolder = this._mediaService.getCurrentFolder();
        folderTitle.textContent = currentFolder ? currentFolder.name : 'Home Directory';
    }

    _updateBulkActions() {
        const bulkBtn = document.getElementById('bulk-delete-btn');
        if (!bulkBtn) return;

        const selectedCount = this._gallery ? this._gallery.getSelectedIds().length : 0;
        if (selectedCount > 1) {
            bulkBtn.style.display = 'block';
            bulkBtn.classList.remove('rbac-hidden');
            bulkBtn.textContent = `Delete Selected (${selectedCount})`;
        } else {
            bulkBtn.style.display = 'none';
            bulkBtn.classList.add('rbac-hidden');
        }
    }
}

MediaManager._instance = null;

export { MediaManager };
