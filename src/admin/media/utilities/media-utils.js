/**
 * MIRA JEWELLERS — MEDIA UTILITIES
 * Sprint 6.6 — Core file helpers & validation routines
 */

export const MediaUtils = {
    /**
     * Format raw bytes into human-readable strings (KB, MB).
     * @param {number} bytes
     * @param {number} [decimals=2]
     * @returns {string}
     */
    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    },

    /**
     * Map file extensions to SVG icons.
     * @param {string} extension — e.g. 'png', 'mp4', 'pdf'
     * @returns {string} — SVG raw string
     */
    getFileIcon(extension) {
        const ext = extension.toLowerCase();
        
        // Video file icon
        if (['mp4', 'mov', 'webm', 'avi'].includes(ext)) {
            return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`;
        }

        // Image file icon
        if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext)) {
            return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
        }

        // Document fallback icon
        return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`;
    },

    /**
     * Client-side validation limits (Sprint 6.6 rules)
     */
    limits: {
        maxImageSize: 15 * 1024 * 1024, // 15MB
        maxVideoSize: 100 * 1024 * 1024, // 100MB
        allowedFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/quicktime']
    },

    /**
     * Validate file size and mime types.
     * @param {File} file
     * @returns {{ valid: boolean, error: string|null }}
     */
    validateFile(file) {
        if (!this.limits.allowedFormats.includes(file.type)) {
            return { valid: false, error: `Invalid format: "${file.name}". Supported: JPEG, PNG, WebP, GIF, MP4.` };
        }

        const isVideo = file.type.startsWith('video/');
        const limit = isVideo ? this.limits.maxVideoSize : this.limits.maxImageSize;

        if (file.size > limit) {
            const sizeStr = this.formatBytes(limit);
            return { valid: false, error: `File "${file.name}" exceeds limit of ${sizeStr}.` };
        }

        return { valid: true, error: null };
    }
};
