/**
 * MIRA JEWELLERS — STORAGE PROVIDER INTERFACE
 * Sprint 6.7.4 — Exposes bucket access helpers
 *
 * Prepared storage endpoints for media operations.
 * Real uploads/deletes are deferred to Sprint 6.7.5.
 */

import { DatabaseProvider } from '../client/provider.js';
import { StorageError } from '../utils/supabase-errors.js';

class StorageProvider {
    static _instance = null;

    static getInstance() {
        if (!StorageProvider._instance) {
            StorageProvider._instance = new StorageProvider();
        }
        return StorageProvider._instance;
    }

    constructor() {
        if (StorageProvider._instance) {
            throw new Error('StorageProvider is a singleton. Use getInstance().');
        }

        this.provider = DatabaseProvider.getInstance();
        
        // Define active enterprise bucket configurations
        this.buckets = Object.freeze({
            PRODUCT_IMAGES: 'product-images',
            COLLECTION_IMAGES: 'collection-images',
            HERO_IMAGES: 'hero-images',
            VIDEOS: 'videos',
            CERTIFICATES: 'certificates',
            AVATARS: 'avatars',
            LOGOS: 'logos',
            DOCUMENTS: 'documents'
        });
    }

    /**
     * Expose access to a specific Supabase Storage bucket client helper.
     * @param {string} bucketName — Key from this.buckets
     * @returns {Object} — Bucket client helper interface
     */
    getBucket(bucketName) {
        const bucketsArray = Object.values(this.buckets);
        if (!bucketsArray.includes(bucketName)) {
            throw new StorageError(`Bucket name "${bucketName}" is invalid.`, bucketName);
        }

        const client = this.provider.getRawClient();
        return client.storage.from(bucketName);
    }

    /**
     * Prepare file validation properties for a bucket.
     * @param {string} bucketName
     */
    getBucketLimits(bucketName) {
        const isPrivate = ['certificates', 'documents'].includes(bucketName);
        const limits = {
            maxSize: bucketName === 'videos' ? 100 * 1024 * 1024 : 15 * 1024 * 1024,
            isPublic: !isPrivate
        };
        return Object.freeze(limits);
    }

    /**
     * Interface placeholder for future uploads.
     */
    async uploadFile(bucketName, path, file) {
        console.warn('[StorageProvider] uploadFile() interface only. Action deferred to Sprint 6.7.5.', { bucketName, path, file });
        return { path, publicUrl: this.getBucket(bucketName).getPublicUrl(path).data.publicUrl };
    }
}

export { StorageProvider };
export default StorageProvider;
