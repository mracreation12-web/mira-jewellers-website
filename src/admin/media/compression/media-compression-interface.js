/**
 * MIRA JEWELLERS — MEDIA COMPRESSION ARCHITECTURE
 * Sprint 6.6 — Client-side Image & Video Compression interface templates
 *
 * Defines API parameters to optimize assets before uploading.
 * Real implementation deferred to Sprint 6.7.
 */

export class MediaCompressionInterface {
    /**
     * @param {Object} options
     * @param {number} [options.imageQuality=0.85] — JPEG/WebP compression quality (0.0 to 1.0)
     * @param {number} [options.maxImageWidth=2560] — Max horizontal dimension
     * @param {number} [options.maxImageHeight=1440] — Max vertical dimension
     * @param {'image/webp'|'image/jpeg'|'original'} [options.targetFormat='image/webp']
     */
    constructor(options = {}) {
        this.imageQuality = options.imageQuality || 0.85;
        this.maxImageWidth = options.maxImageWidth || 2560;
        this.maxImageHeight = options.maxImageHeight || 1440;
        this.targetFormat = options.targetFormat || 'image/webp';
    }

    /**
     * Compress an image file using HTML Canvas.
     * @param {File} file — Original file
     * @returns {Promise<File>} — Compressed File item
     */
    async compressImage(file) {
        console.warn('[MediaCompression] compressImage() interface only. Deferred to Sprint 6.7.', file);
        return file;
    }

    /**
     * Compress a video file using WebAssembly/FFmpeg parameters.
     * @param {File} file
     * @returns {Promise<File>}
     */
    async compressVideo(file) {
        console.warn('[MediaCompression] compressVideo() interface only. Deferred to Sprint 6.7.', file);
        return file;
    }
}
export default MediaCompressionInterface;
