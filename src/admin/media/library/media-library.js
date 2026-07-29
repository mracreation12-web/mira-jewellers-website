/**
 * MIRA JEWELLERS — MEDIA LIBRARY NAVIGATOR
 * Sprint 6.6 — Folders Tree & Library Search Header
 */

import { MediaUtils } from '../utilities/media-utils.js';
import { MediaService } from '../services/media-service.js';

class MediaLibrary {
    /**
     * @param {HTMLElement} container — Mount target
     * @param {Object} callbacks — { onFolderChange, onSearch, onFilterChange, onSortChange, onLayoutChange, onAddFolder }
     */
    constructor(container, {
        onFolderChange,
        onSearch,
        onFilterChange,
        onSortChange,
        onLayoutChange,
        onAddFolder
    }) {
        this.container = container;
        this.onFolderChange = onFolderChange;
        this.onSearch = onSearch;
        this.onFilterChange = onFilterChange;
        this.onSortChange = onSortChange;
        this.onLayoutChange = onLayoutChange;
        this.onAddFolder = onAddFolder;

        this._mediaService = MediaService.getInstance();
        this._listeners = [];
    }

    render() {
        this.destroy();

        const folders = this._mediaService.getFolders();
        const activeFolderId = this._mediaService.getCurrentFolderId();
        const activeFolder = this._mediaService.getCurrentFolder();
        const storage = this._mediaService.getStorageMetrics();

        this.container.innerHTML = `
            <div class="admin-media-library-sidebar">
                <!-- Storage Meter -->
                <div class="admin-media-storage-widget" tabindex="0" aria-label="Storage Usage: ${MediaUtils.formatBytes(storage.used)} of ${MediaUtils.formatBytes(storage.total)} used">
                    <div class="admin-storage-header">
                        <span class="admin-storage-title">Storage Used</span>
                        <span class="admin-storage-value">${MediaUtils.formatBytes(storage.used)} / 10 GB</span>
                    </div>
                    <div class="admin-storage-progress-bar">
                        <div class="admin-storage-progress-fill" style="width: ${storage.percentage}%;"></div>
                    </div>
                </div>

                <!-- Folders Tree Navigator -->
                <div class="admin-folders-nav" role="navigation" aria-label="Media Folders">
                    <div class="admin-folders-header">
                        <span class="admin-folders-title">Directories</span>
                        <button type="button" class="admin-add-folder-btn" id="new-folder-btn" aria-label="Create New Folder">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                    </div>

                    <ul class="admin-folders-list" role="tree">
                        <!-- Root Folder link -->
                        <li role="none">
                            <button type="button" class="admin-folder-link ${!activeFolderId ? 'active' : ''}" data-folder-id="" role="treeitem" aria-selected="${!activeFolderId}" tabindex="0">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                                <span class="admin-folder-name">Home Directory</span>
                            </button>
                        </li>

                        <!-- Render other folders -->
                        ${folders.map(f => `
                            <li role="none">
                                <button type="button" class="admin-folder-link ${activeFolderId === f.id ? 'active' : ''}" data-folder-id="${f.id}" role="treeitem" aria-selected="${activeFolderId === f.id}" tabindex="0">
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                                    <span class="admin-folder-name">${f.name}</span>
                                    <span class="admin-folder-count" aria-label="${f.count} items">${f.count}</span>
                                </button>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>

            <!-- Toolbar Header Section (Search & Filter bar) -->
            <div class="admin-media-library-toolbar">
                <div class="admin-media-search-wrap">
                    <input type="search" id="media-search" class="admin-media-search-input" placeholder="Search assets..." aria-label="Search media files" />
                </div>
                
                <div class="admin-media-filter-row">
                    <!-- Filters -->
                    <div class="admin-media-filters" role="group" aria-label="Filter assets category">
                        <button type="button" class="admin-filter-tab active" data-filter="all">All</button>
                        <button type="button" class="admin-filter-tab" data-filter="images">Images</button>
                        <button type="button" class="admin-filter-tab" data-filter="videos">Videos</button>
                        <button type="button" class="admin-filter-tab" data-filter="favorites">Favorites</button>
                    </div>

                    <!-- Sorters -->
                    <div class="admin-media-sorters">
                        <select id="media-sort" class="admin-select" aria-label="Sort files">
                            <option value="date-desc">Newest First</option>
                            <option value="name-asc">Name A-Z</option>
                            <option value="name-desc">Name Z-A</option>
                            <option value="size-desc">Largest Size</option>
                            <option value="size-asc">Smallest Size</option>
                        </select>

                        <!-- Layout toggles -->
                        <div class="admin-layout-toggles">
                            <button type="button" class="admin-layout-btn active" data-layout="grid" aria-label="Grid view">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                            </button>
                            <button type="button" class="admin-layout-btn" data-layout="list" aria-label="List view">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                            </button>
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

    _bindEvents() {
        // Folder links
        const folderLinks = this.container.querySelectorAll('.admin-folder-link');
        folderLinks.forEach(link => {
            const fid = link.dataset.folderId;
            this._addTrackedListener(link, 'click', () => {
                this._mediaService.setCurrentFolderId(fid);
                if (this.onFolderChange) this.onFolderChange(fid);
            });
        });

        // Create new folder button
        const newFolderBtn = this.container.querySelector('#new-folder-btn');
        if (newFolderBtn) {
            this._addTrackedListener(newFolderBtn, 'click', () => {
                const folderName = prompt('Enter folder name:');
                if (folderName && folderName.trim()) {
                    this._mediaService.createFolder(folderName.trim());
                    this.render();
                    if (this.onAddFolder) this.onAddFolder();
                }
            });
        }

        // Search Input
        const searchInput = this.container.querySelector('#media-search');
        if (searchInput) {
            this._addTrackedListener(searchInput, 'input', (e) => {
                if (this.onSearch) this.onSearch(e.target.value);
            });
        }

        // Category filter buttons
        const filters = this.container.querySelectorAll('.admin-filter-tab');
        filters.forEach(btn => {
            this._addTrackedListener(btn, 'click', () => {
                filters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (this.onFilterChange) this.onFilterChange(btn.dataset.filter);
            });
        });

        // Sorting selector
        const sortSelect = this.container.querySelector('#media-sort');
        if (sortSelect) {
            this._addTrackedListener(sortSelect, 'change', (e) => {
                if (this.onSortChange) this.onSortChange(e.target.value);
            });
        }

        // Layout buttons (grid/list)
        const layoutButtons = this.container.querySelectorAll('.admin-layout-btn');
        layoutButtons.forEach(btn => {
            this._addTrackedListener(btn, 'click', () => {
                layoutButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (this.onLayoutChange) this.onLayoutChange(btn.dataset.layout);
            });
        });
    }
}

export { MediaLibrary };
