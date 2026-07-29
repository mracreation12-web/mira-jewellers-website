/**
 * MIRA JEWELLERS — MEDIA CROPPER ARCHITECTURE
 * Sprint 6.6 — Image Cropping interface templates
 *
 * Prepared API specifications for image dimension crop modifications.
 * Real implementation deferred to Sprint 6.7.
 */

export class MediaCropperInterface {
    /**
     * @param {Object} config
     * @param {number} [config.aspectRatio=1] — 1 (Square), 16/9, 4/3, etc.
     * @param {number[]} [config.minDimensions=[200, 200]] — [width, height]
     * @param {boolean} [config.freeCrop=true]
     */
    constructor(config = {}) {
        this.aspectRatio = config.aspectRatio || 1;
        this.minDimensions = config.minDimensions || [200, 200];
        this.freeCrop = config.freeCrop !== false;
    }

    /**
     * Initialize image crop selection overlay.
     * @param {HTMLImageElement} imageElement — Target DOM image element
     * @returns {Promise<boolean>} — True when selection boundaries successfully initialized
     */
    async initializeCropBox(imageElement) {
        console.warn('[MediaCropper] Interface only. CropBox initialization deferred to Sprint 6.7.', imageElement);
        return true;
    }

    /**
     * Crop image using defined boundary box coordinates.
     * @param {Object} coordinates — { x, y, width, height }
     * @returns {Promise<Blob>} — Returns cropped binary file Blob
     */
    async executeCrop(coordinates) {
        console.warn('[MediaCropper] Execute crop requested. Boundary:', coordinates);
        throw new Error('executeCrop() method is in architecture state. Implementation deferred.');
    }
}
