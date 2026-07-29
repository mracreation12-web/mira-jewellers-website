/**
 * MIRA JEWELLERS — DRAG & DROP MEDIA UPLOADER
 * Sprint 6.6 — Core Uploader Component
 */

import { MediaUtils } from '../utilities/media-utils.js';
import { UploadQueueItem } from '../models/media-model.js';
import { MediaService } from '../services/media-service.js';

class MediaUploader {
    /**
     * @param {HTMLElement} container — Mounting target
     * @param {Function} onUploadComplete — Callback on successful upload completions
     */
    constructor(container, onUploadComplete) {
        this.container = container;
        this.onUploadComplete = onUploadComplete;
        this._queue = [];
        this._listeners = [];
        this._mediaService = MediaService.getInstance();
    }

    render() {
        this.container.innerHTML = `
            <div class="admin-media-uploader" role="region" aria-label="Media File Uploader">
                <!-- Dropzone Area -->
                <div class="admin-media-dropzone" id="dropzone" tabindex="0" aria-describedby="dropzone-hint">
                    <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="var(--admin-gold-primary)" stroke-width="1.5" aria-hidden="true">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="17 8 12 3 7 8"></polyline>
                        <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <p class="admin-dropzone-title">Drag & drop files or <span class="text-gold">browse</span></p>
                    <span id="dropzone-hint" class="admin-dropzone-hint">Supports JPEG, PNG, WebP, GIF, MP4 (Max 15MB images / 100MB video)</span>
                    <input type="file" id="file-input" multiple class="rbac-hidden" accept="image/*,video/*" />
                </div>

                <!-- Validation Alerts Mount -->
                <div class="admin-uploader-errors" id="uploader-errors-list"></div>

                <!-- Upload Queue List -->
                <div class="admin-uploader-queue" id="upload-queue-container" style="display: none;">
                    <div class="admin-queue-header">
                        <span class="admin-queue-title">Upload Queue</span>
                        <div class="admin-queue-actions">
                            <button type="button" class="admin-btn admin-btn--mini admin-btn--outline" id="cancel-all-btn">Cancel All</button>
                        </div>
                    </div>
                    <div class="admin-queue-list" id="queue-items-list"></div>
                </div>
            </div>
        `;

        this._bindDropzoneEvents();
    }

    destroy() {
        this._listeners.forEach(({ target, type, listener }) => {
            try {
                target.removeEventListener(type, listener);
            } catch (_) {}
        });
        this._listeners = [];
        this._queue.forEach(item => {
            if (item.timer) clearInterval(item.timer);
        });
        this._queue = [];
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

    _bindDropzoneEvents() {
        const dropzone = this.container.querySelector('#dropzone');
        const fileInput = this.container.querySelector('#file-input');

        if (!dropzone || !fileInput) return;

        // Click to open file explorer
        this._addTrackedListener(dropzone, 'click', () => fileInput.click());

        // Drag/drop visual highlights
        this._addTrackedListener(dropzone, 'dragover', (e) => {
            e.preventDefault();
            dropzone.classList.add('drag-over');
        });

        this._addTrackedListener(dropzone, 'dragleave', () => {
            dropzone.classList.remove('drag-over');
        });

        this._addTrackedListener(dropzone, 'drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('drag-over');
            if (e.dataTransfer.files.length > 0) {
                this._processSelectedFiles(e.dataTransfer.files);
            }
        });

        this._addTrackedListener(fileInput, 'change', () => {
            if (fileInput.files.length > 0) {
                this._processSelectedFiles(fileInput.files);
                fileInput.value = ''; // Reset input to re-trigger change event next time
            }
        });
    }

    /**
     * Parse selected files, perform size and mime-type validations, and append to the queue.
     * @param {FileList} files
     */
    _processSelectedFiles(files) {
        const errorMount = this.container.querySelector('#uploader-errors-list');
        if (errorMount) errorMount.innerHTML = '';

        Array.from(files).forEach(file => {
            const validation = MediaUtils.validateFile(file);
            if (!validation.valid) {
                this._renderValidationError(validation.error);
                return;
            }

            // Create queue item
            const id = 'q' + Date.now() + Math.random().toString(36).substr(2, 5);
            const item = new UploadQueueItem({ id, file, progress: 0, status: 'pending' });
            
            this._queue.push(item);
            this._renderQueueList();
            this._simulateUpload(item);
        });
    }

    _renderValidationError(errorMsg) {
        const errorMount = this.container.querySelector('#uploader-errors-list');
        if (!errorMount) return;

        const errorDiv = document.createElement('div');
        errorDiv.className = 'admin-uploader-error-banner animate-fade-in';
        errorDiv.setAttribute('role', 'alert');
        errorDiv.innerHTML = `
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            <span>${errorMsg}</span>
        `;
        errorMount.appendChild(errorDiv);
        
        // Auto fade error out in 4.5 seconds
        setTimeout(() => errorDiv.remove(), 4500);
    }

    /**
     * Render the upload queue panel.
     */
    _renderQueueList() {
        const container = this.container.querySelector('#upload-queue-container');
        const listMount = this.container.querySelector('#queue-items-list');

        if (!container || !listMount) return;

        if (this._queue.length === 0) {
            container.style.display = 'none';
            return;
        }

        container.style.display = 'block';
        listMount.innerHTML = this._queue.map(item => this._generateQueueItemHtml(item)).join('');

        this._bindQueueRowActions();
    }

    _generateQueueItemHtml(item) {
        const statusColors = { pending: 'muted', uploading: 'info', completed: 'success', failed: 'error' };
        const color = statusColors[item.status] || 'muted';

        const sizeStr = MediaUtils.formatBytes(item.file.size);
        const progressPercent = `${Math.floor(item.progress)}%`;

        let actionButton = '';
        if (item.status === 'uploading' || item.status === 'pending') {
            actionButton = `<button type="button" class="admin-queue-cancel" data-cancel-id="${item.id}" aria-label="Cancel Upload"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>`;
        } else if (item.status === 'failed') {
            actionButton = `<button type="button" class="admin-queue-retry" data-retry-id="${item.id}" aria-label="Retry Upload"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path></svg></button>`;
        } else {
            actionButton = `<span class="text-green font-medium" style="font-size: 11px;">Done</span>`;
        }

        return `
            <div class="admin-queue-row admin-queue-row--${color}" id="row-${item.id}">
                <div class="admin-queue-row__info">
                    <span class="admin-queue-file-name" title="${item.file.name}">${item.file.name}</span>
                    <span class="admin-queue-file-size">${sizeStr} &bull; ${item.status.toUpperCase()}</span>
                </div>
                <div class="admin-queue-row__progress-wrap">
                    <div class="admin-queue-progress-bar">
                        <div class="admin-queue-progress-fill" style="width: ${progressPercent};"></div>
                    </div>
                    <span class="admin-queue-progress-percent">${progressPercent}</span>
                </div>
                <div class="admin-queue-row__actions">${actionButton}</div>
            </div>
        `;
    }

    _bindQueueRowActions() {
        // Cancel Action
        const cancelButtons = this.container.querySelectorAll('.admin-queue-cancel');
        cancelButtons.forEach(btn => {
            const id = btn.dataset.cancelId;
            this._addTrackedListener(btn, 'click', () => this._cancelUpload(id));
        });

        // Retry Action
        const retryButtons = this.container.querySelectorAll('.admin-queue-retry');
        retryButtons.forEach(btn => {
            const id = btn.dataset.retryId;
            this._addTrackedListener(btn, 'click', () => {
                const item = this._queue.find(q => q.id === id);
                if (item) {
                    item.status = 'pending';
                    item.progress = 0;
                    item.error = null;
                    this._renderQueueList();
                    this._simulateUpload(item);
                }
            });
        });

        // Cancel All Button
        const cancelAllBtn = this.container.querySelector('#cancel-all-btn');
        if (cancelAllBtn) {
            this._addTrackedListener(cancelAllBtn, 'click', () => {
                this._queue.forEach(item => {
                    if (item.timer) clearInterval(item.timer);
                });
                this._queue = [];
                this._renderQueueList();
            });
        }
    }

    /**
     * Simulate upload progress increments dynamically.
     * @param {UploadQueueItem} item
     */
    _simulateUpload(item) {
        item.status = 'uploading';
        
        let currentProgress = 0;
        const uploadSpeed = 10; // progress step speed

        item.timer = setInterval(() => {
            currentProgress += Math.random() * 8 + 2;

            if (currentProgress >= 100) {
                clearInterval(item.timer);
                item.progress = 100;
                item.status = 'completed';

                // Add file to MediaService memory cache
                this._mediaService.addMockUploadedFile(item.file);

                this._renderQueueList();

                // Trigger callback to re-render gallery assets
                if (this.onUploadComplete) this.onUploadComplete();
                
                // Clear completed items from queue in 3.5 seconds
                setTimeout(() => {
                    this._queue = this._queue.filter(q => q.id !== item.id);
                    this._renderQueueList();
                }, 3500);
            } else {
                item.progress = currentProgress;
                
                // Simulate random failure on 2.5% of uploads for high-fidelity states
                if (currentProgress > 45 && currentProgress < 55 && Math.random() < 0.025) {
                    clearInterval(item.timer);
                    item.status = 'failed';
                    item.error = 'Simulation upload connection error.';
                    this._renderQueueList();
                } else {
                    // Update progress bar width directly in DOM to avoid full HTML rebuild during upload
                    const fill = this.container.querySelector(`#row-${item.id} .admin-queue-progress-fill`);
                    const percent = this.container.querySelector(`#row-${item.id} .admin-queue-progress-percent`);
                    if (fill) fill.style.width = `${Math.floor(currentProgress)}%`;
                    if (percent) percent.textContent = `${Math.floor(currentProgress)}%`;
                }
            }
        }, 150);
    }

    _cancelUpload(id) {
        const item = this._queue.find(q => q.id === id);
        if (item) {
            if (item.timer) clearInterval(item.timer);
            this._queue = this._queue.filter(q => q.id !== id);
            this._renderQueueList();
        }
    }
}

export { MediaUploader };
