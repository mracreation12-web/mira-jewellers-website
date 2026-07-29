/**
 * MIRA JEWELLERS — MEDIA DATA SERVICE
 * Sprint 6.6 — Mock asset database & directory navigator
 */

class MediaService {
    constructor() {
        this._folders = [
            { id: 'f1', name: 'Products', path: '/Products', count: 12 },
            { id: 'f2', name: 'Campaigns', path: '/Campaigns', count: 4 },
            { id: 'f3', name: 'Instagram Banners', path: '/Instagram Banners', count: 8 },
            { id: 'f4', name: 'Showroom Press', path: '/Showroom Press', count: 3 }
        ];

        this._assets = [
            // Root assets
            { id: 'a1', name: 'Flagship Storefront Main', folderId: null, extension: 'jpg', url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80', size: 2450000, type: 'image/jpeg', dimensions: '3840 x 2160', date: 'Jul 27, 2026', alt: 'Mira flagship exterior facade in London', seoTitle: 'Mira Flagship Showroom Outside View', seoDescription: 'Outside exterior facade details of Mira Jewellers luxury flagship boutique.', favorite: true },
            { id: 'a2', name: 'Diamond Ring Concept Rendering', folderId: 'f1', extension: 'webp', url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80', size: 840000, type: 'image/webp', dimensions: '2048 x 2048', date: 'Jul 26, 2026', alt: 'Diamond solitaire eternity band white gold rendering', seoTitle: 'White Gold Diamond Ring Rendering', seoDescription: 'Concept white gold rendering of solitaire diamond wedding ring.', favorite: true },
            { id: 'a3', name: 'Luxury Emerald Necklace Close', folderId: 'f1', extension: 'png', url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80', size: 4890000, type: 'image/png', dimensions: '3000 x 3000', date: 'Jul 25, 2026', alt: 'Deep green emerald teardrop necklace close crop', seoTitle: 'Emerald Pendant Teardrop Crop Detail', seoDescription: 'Detailed emerald teardrop necklace on black velvet mannequin.', favorite: false },
            { id: 'a4', name: 'Bridal Editorial Model Pose', folderId: 'f2', extension: 'jpg', url: 'https://images.unsplash.com/photo-1511943044008-e6289f04a546?w=800&auto=format&fit=crop&q=80', size: 3120000, type: 'image/jpeg', dimensions: '4000 x 2660', date: 'Jul 24, 2026', alt: 'Model posing with sapphire tiara and veil', seoTitle: 'Sapphire Tiara Bridal Campaign Shoot', seoDescription: 'Bridal campaign model posing wearing custom luxury sapphire tiara.', favorite: false },
            { id: 'a5', name: '18K Gold Bangle Polish Clip', folderId: 'f3', extension: 'mp4', url: 'https://assets.mixkit.co/videos/preview/mixkit-polishing-a-gold-ring-in-a-workshop-43229-large.mp4', size: 18500000, type: 'video/mp4', dimensions: '1920 x 1080', date: 'Jul 23, 2026', alt: 'Polishing 18k gold bangle in workshop', seoTitle: 'Bangle Hand Polishing Video Workshop', seoDescription: 'Goldsmith hand polishing 18k yellow gold bangle details.', favorite: true },
            { id: 'a6', name: 'Press Launch Ribbon Cut', folderId: 'f4', extension: 'jpg', url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80', size: 1450000, type: 'image/jpeg', dimensions: '2400 x 1800', date: 'Jul 22, 2026', alt: 'Ribbon cut ribbon opening press ceremony', seoTitle: 'Boutique Grand Opening Press Ribbon', seoDescription: 'Ribbon cutting press photo grand opening flagship boutique.', favorite: false }
        ];

        this._currentFolderId = null;
        this._storageUsed = 1245000000; // 1.24 GB
        this._storageTotal = 10 * 1024 * 1024 * 1024; // 10 GB
    }

    static getInstance() {
        if (!MediaService._instance) {
            MediaService._instance = new MediaService();
        }
        return MediaService._instance;
    }

    // ─── DIRECTORY OPERATIONS ─────────────────────────────────────

    getFolders() {
        return [...this._folders];
    }

    getCurrentFolder() {
        if (!this._currentFolderId) return null;
        return this._folders.find(f => f.id === this._currentFolderId) || null;
    }

    getCurrentFolderId() {
        return this._currentFolderId;
    }

    setCurrentFolderId(id) {
        this._currentFolderId = id || null;
    }

    createFolder(name) {
        const id = 'f' + (this._folders.length + 1);
        const folder = { id, name, path: `/${name}`, count: 0 };
        this._folders.push(folder);
        return folder;
    }

    // ─── ASSET OPERATIONS ─────────────────────────────────────────

    getAssets(searchQuery = '', filterCategory = 'all', sortOption = 'date-desc') {
        let list = this._assets.filter(a => a.folderId === this._currentFolderId);

        // Search match
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            list = list.filter(a => a.name.toLowerCase().includes(query) || (a.alt && a.alt.toLowerCase().includes(query)));
        }

        // Category match
        if (filterCategory !== 'all') {
            if (filterCategory === 'images') {
                list = list.filter(a => a.type.startsWith('image/'));
            } else if (filterCategory === 'videos') {
                list = list.filter(a => a.type.startsWith('video/'));
            } else if (filterCategory === 'favorites') {
                list = list.filter(a => a.favorite);
            }
        }

        // Sorting
        list.sort((a, b) => {
            if (sortOption === 'name-asc') return a.name.localeCompare(b.name);
            if (sortOption === 'name-desc') return b.name.localeCompare(a.name);
            if (sortOption === 'size-asc') return a.size - b.size;
            if (sortOption === 'size-desc') return b.size - a.size;
            
            // date-desc default
            return new Date(b.date) - new Date(a.date);
        });

        return list;
    }

    renameAsset(id, newName) {
        const asset = this._assets.find(a => a.id === id);
        if (asset) asset.name = newName;
    }

    deleteAsset(id) {
        const asset = this._assets.find(a => a.id === id);
        if (asset) {
            this._storageUsed -= asset.size;
            this._assets = this._assets.filter(a => a.id !== id);
        }
    }

    deleteBulk(ids) {
        ids.forEach(id => this.deleteAsset(id));
    }

    moveAsset(id, targetFolderId) {
        const asset = this._assets.find(a => a.id === id);
        if (asset) {
            // decrement old folder count, increment new
            const oldFolder = this._folders.find(f => f.id === asset.folderId);
            if (oldFolder) oldFolder.count--;
            
            const newFolder = this._folders.find(f => f.id === targetFolderId);
            if (newFolder) newFolder.count++;

            asset.folderId = targetFolderId || null;
        }
    }

    updateMetadata(id, alt, seoTitle, seoDescription) {
        const asset = this._assets.find(a => a.id === id);
        if (asset) {
            asset.alt = alt;
            asset.seoTitle = seoTitle;
            asset.seoDescription = seoDescription;
        }
    }

    toggleFavorite(id) {
        const asset = this._assets.find(a => a.id === id);
        if (asset) asset.favorite = !asset.favorite;
    }

    getStorageMetrics() {
        return {
            used: this._storageUsed,
            total: this._storageTotal,
            percentage: (this._storageUsed / this._storageTotal) * 100
        };
    }

    addMockUploadedFile(file) {
        const id = 'a' + (this._assets.length + 1);
        const name = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
        const ext = file.name.substring(file.name.lastIndexOf('.') + 1) || 'jpg';
        const mockUrls = {
            jpg: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
            webp: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80',
            png: 'https://images.unsplash.com/photo-1511943044008-e6289f04a546?w=800&auto=format&fit=crop&q=80',
            mp4: 'https://assets.mixkit.co/videos/preview/mixkit-polishing-a-gold-ring-in-a-workshop-43229-large.mp4'
        };

        const newAsset = {
            id,
            name,
            folderId: this._currentFolderId,
            extension: ext,
            url: mockUrls[ext.toLowerCase()] || mockUrls.jpg,
            size: file.size,
            type: file.type,
            dimensions: '2000 x 2000',
            date: 'Just now',
            alt: `Uploaded ${name} jewlery asset`,
            seoTitle: name,
            seoDescription: `Luxury product asset close up of ${name}`,
            favorite: false
        };

        this._assets.push(newAsset);
        this._storageUsed += file.size;

        // increment current folder count
        const folder = this._folders.find(f => f.id === this._currentFolderId);
        if (folder) folder.count++;

        return newAsset;
    }
}

MediaService._instance = null;

export { MediaService };
