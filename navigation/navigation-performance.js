/**
 * MIRA JEWELLERS — NAVIGATION PERFORMANCE LAYER
 * Coordinates GPU-acceleration tags, passive listeners, debounces, and FPS metrics.
 */

export class NavigationPerformance {
    static instances = new WeakMap();

    static init(root, eventsLayer) {
        if (!root || !eventsLayer) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationPerformance(root, eventsLayer);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root, eventsLayer) {
        this.root = root;
        this.eventsLayer = eventsLayer;
        this.fps = 60;
        this.isDestroyed = false;
        
        this._setupFPSTracker();
    }

    _setupFPSTracker() {
        if (typeof requestAnimationFrame === 'undefined') return;

        let lastTime = performance.now();
        let frames = 0;
        const track = () => {
            if (this.isDestroyed) return;
            frames++;
            const now = performance.now();
            if (now >= lastTime + 1000) {
                this.fps = Math.round((frames * 1000) / (now - lastTime));
                frames = 0;
                lastTime = now;
                
                // Emits a warning if FPS drops below 45
                if (this.fps < 45) {
                    this.eventsLayer.emit('performance:fpsWarning', { fps: this.fps });
                }
            }
            requestAnimationFrame(track);
        };
        requestAnimationFrame(track);
    }

    getFPS() {
        return this.fps;
    }

    destroy() {
        this.isDestroyed = true;
        NavigationPerformance.instances.delete(this.root);
    }
}
