/**
 * MIRA JEWELLERS — NAVIGATION REGISTRY LAYER
 * Tracks active GSAP animations, timelines, and ScrollTrigger instances for clean lifecycle teardown.
 */

export class NavigationRegistry {
    static instances = new WeakMap();

    static init(root) {
        if (!root) return null;
        if (this.instances.has(root)) return this.instances.get(root);

        const instance = new NavigationRegistry(root);
        this.instances.set(root, instance);
        return instance;
    }

    constructor(root) {
        this.root = root;
        this.timelines = new Map();
        this.scrollTriggers = new Map();
    }

    registerTimeline(key, timeline) {
        if (this.timelines.has(key)) {
            const oldTl = this.timelines.get(key);
            oldTl.kill();
        }
        this.timelines.set(key, timeline);
    }

    registerScrollTrigger(key, trigger) {
        if (this.scrollTriggers.has(key)) {
            const oldSt = this.scrollTriggers.get(key);
            oldSt.kill();
        }
        this.scrollTriggers.set(key, trigger);
    }

    kill(key) {
        if (this.timelines.has(key)) {
            this.timelines.get(key).kill();
            this.timelines.delete(key);
        }
        if (this.scrollTriggers.has(key)) {
            this.scrollTriggers.get(key).kill();
            this.scrollTriggers.delete(key);
        }
    }

    destroyAll() {
        this.timelines.forEach(tl => tl.kill());
        this.timelines.clear();
        this.scrollTriggers.forEach(st => st.kill());
        this.scrollTriggers.clear();
    }

    destroy() {
        this.destroyAll();
        NavigationRegistry.instances.delete(this.root);
    }
}
