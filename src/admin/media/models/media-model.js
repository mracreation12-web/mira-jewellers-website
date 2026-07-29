/**
 * MIRA JEWELLERS — MEDIA DATA MODELS
 * Sprint 6.6 — Core schema definitions for media types
 */

export class MediaFolder {
    /**
     * @param {Object} props
     * @param {string} props.id
     * @param {string} props.name
     * @param {string} props.path
     * @param {number} [props.count=0]
     */
    constructor({ id, name, path, count = 0 }) {
        this.id = id;
        this.name = name;
        this.path = path;
        this.count = count;
    }
}

export class MediaAsset {
    /**
     * @param {Object} props
     * @param {string} props.id
     * @param {string} props.name
     * @param {string|null} props.folderId
     * @param {string} props.extension
     * @param {string} props.url
     * @param {number} props.size
     * @param {string} props.type
     * @param {string} props.dimensions
     * @param {string} props.date
     * @param {string} [props.alt='']
     * @param {string} [props.seoTitle='']
     * @param {string} [props.seoDescription='']
     * @param {boolean} [props.favorite=false]
     */
    constructor({
        id,
        name,
        folderId,
        extension,
        url,
        size,
        type,
        dimensions,
        date,
        alt = '',
        seoTitle = '',
        seoDescription = '',
        favorite = false
    }) {
        this.id = id;
        this.name = name;
        this.folderId = folderId;
        this.extension = extension;
        this.url = url;
        this.size = size;
        this.type = type;
        this.dimensions = dimensions;
        this.date = date;
        this.alt = alt;
        this.seoTitle = seoTitle;
        this.seoDescription = seoDescription;
        this.favorite = favorite;
    }
}

export class UploadQueueItem {
    /**
     * @param {Object} props
     * @param {string} props.id
     * @param {File} props.file
     * @param {number} [props.progress=0]
     * @param {'pending'|'uploading'|'completed'|'failed'} [props.status='pending']
     * @param {string|null} [props.error=null]
     */
    constructor({ id, file, progress = 0, status = 'pending', error = null }) {
        this.id = id;
        this.file = file;
        this.progress = progress;
        this.status = status;
        this.error = error;
    }
}
