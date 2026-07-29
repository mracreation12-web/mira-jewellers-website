/**
 * MIRA JEWELLERS — HERO MEDIA INTEGRATION LAYER
 * Phase 06 — Production Foundation
 *
 * Exclusively handles native DOM media loading, responsive injection, 
 * and accessibility fallbacks. Emits native DOM events for the Events Layer.
 */

export class HeroMedia {
    static instances = new WeakMap();

    static init(rootElement) {
        if (!rootElement) return null;
        if (this.instances.has(rootElement)) return this.instances.get(rootElement);

        const instance = new HeroMedia(rootElement);
        this.instances.set(rootElement, instance);
        return instance;
    }

    constructor(root) {
        this.root = root;
        
        this.dom = {
            mediaContainer: this.root.querySelector('#hero-media-container'),
            video: this.root.querySelector('.hero-media__video'),
            picture: this.root.querySelector('.hero-media__picture'),
            fallback: this.root.querySelector('.hero-media__fallback')
        };

        this.state = {
            isDesktop: window.matchMedia('(min-width: 1024px)').matches,
            isReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            isSlowNetwork: false,
            isVideoLoaded: false,
            isImageLoaded: false,
            autoplayBlocked: false
        };

        // Network awareness check
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (conn) {
            if (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g' || conn.effectiveType === '3g') {
                this.state.isSlowNetwork = true;
            }
        }

        if (!this.dom.video || !this.dom.picture) {
            console.warn('HeroMedia: Required media elements missing.');
            return;
        }

        this.boundHandlers = {
            onResize: this.handleResize.bind(this),
            onMotionChange: this.handleMotionChange.bind(this),
            onVideoLoaded: this.handleVideoLoaded.bind(this),
            onVideoError: this.handleVideoError.bind(this),
            onImageLoaded: this.handleImageLoaded.bind(this),
            onImageError: this.handleImageError.bind(this),
            
            // Video Playback Events
            onPlay: () => this.emit('hero:videoStarted'),
            onPlaying: this.handleVideoPlaying.bind(this),
            onPause: () => this.emit('hero:videoPaused'),
            onEnded: () => this.emit('hero:videoEnded'),
            
            // Visibility & Interaction
            onVisibilityChange: this.handleVisibilityChange.bind(this),
            onHeroEnter: this.handleHeroEnter.bind(this),
            onHeroExit: this.handleHeroExit.bind(this),
            onUserInteraction: this.retryAutoplay.bind(this)
        };

        this.setup();
    }

    setup() {
        this.emit('hero:mediaLoading');

        // Setup Event Listeners
        window.matchMedia('(min-width: 1024px)').addEventListener('change', this.boundHandlers.onResize);
        window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', this.boundHandlers.onMotionChange);

        // Bind Media Events
        this.dom.video.addEventListener('loadeddata', this.boundHandlers.onVideoLoaded);
        this.dom.video.addEventListener('error', this.boundHandlers.onVideoError, true);
        this.dom.video.addEventListener('play', this.boundHandlers.onPlay);
        this.dom.video.addEventListener('playing', this.boundHandlers.onPlaying);
        this.dom.video.addEventListener('pause', this.boundHandlers.onPause);
        this.dom.video.addEventListener('ended', this.boundHandlers.onEnded);

        // Bind Visibility Events
        document.addEventListener('visibilitychange', this.boundHandlers.onVisibilityChange);
        this.root.addEventListener('hero:enter', this.boundHandlers.onHeroEnter);
        this.root.addEventListener('hero:exit', this.boundHandlers.onHeroExit);

        if (this.dom.fallback.complete) {
            this.handleImageLoaded();
        } else {
            this.dom.fallback.addEventListener('load', this.boundHandlers.onImageLoaded);
            this.dom.fallback.addEventListener('error', this.boundHandlers.onImageError);
        }

        // Initialize Media State
        this.injectMedia();
        this.applyAccessibilityRules();
    }

    injectMedia() {
        if (this.state.isSlowNetwork) {
            // Prevent video download completely on slow networks / save-data
            this.dom.video.style.display = 'none';
            this.dom.picture.style.opacity = '1';
            this.emit('hero:fallbackLoaded');
            return;
        }

        // Prevent unnecessary network requests by only injecting the required source
        const dataset = this.dom.video.dataset;
        const targetSrc = this.state.isDesktop ? dataset.desktopSrc : dataset.mobileSrc;
        const targetPoster = this.state.isDesktop ? dataset.desktopPoster : dataset.mobilePoster;

        const currentSrc = this.dom.video.querySelector('source');

        // Check if change is required
        if (!currentSrc || currentSrc.src.indexOf(targetSrc) === -1) {
            // Emulate Poster State natively before video loads
            this.emit('hero:posterVisible');

            this.dom.video.innerHTML = ''; // Clear existing sources
            const source = document.createElement('source');
            source.src = targetSrc;
            source.type = 'video/mp4';
            
            this.dom.video.poster = targetPoster;
            this.dom.video.appendChild(source);
            
            this.state.isVideoLoaded = false;
            this.dom.video.load(); // Trigger new download
        }
    }

    handleResize(e) {
        const isDesktopNow = e.matches;
        if (this.state.isDesktop !== isDesktopNow) {
            this.state.isDesktop = isDesktopNow;
            this.injectMedia();
            this.applyAccessibilityRules();
        }
    }

    handleMotionChange(e) {
        this.state.isReducedMotion = e.matches;
        this.applyAccessibilityRules();
    }

    applyAccessibilityRules() {
        if (this.state.isReducedMotion || this.state.isSlowNetwork) {
            this.dom.video.pause();
            // Ensure poster is fully opaque
            this.dom.picture.style.opacity = '1';
        } else {
            // Play promise handling
            const playPromise = this.dom.video.play();
            if (playPromise !== undefined) {
                playPromise.catch((err) => {
                    if (err.name === 'NotAllowedError') {
                        // Autoplay prevented by browser
                        this.state.autoplayBlocked = true;
                        this.dom.picture.style.opacity = '1'; // Keep poster visible
                        
                        // Wait for user interaction to retry
                        document.addEventListener('click', this.boundHandlers.onUserInteraction, { once: true });
                        document.addEventListener('touchstart', this.boundHandlers.onUserInteraction, { once: true });
                        document.addEventListener('keydown', this.boundHandlers.onUserInteraction, { once: true });
                    } else {
                        // Actual media decoding/network error
                        this.handleVideoError();
                    }
                });
            }
        }
    }

    retryAutoplay() {
        if (this.state.autoplayBlocked && !this.state.isReducedMotion && !this.state.isSlowNetwork) {
            const playPromise = this.dom.video.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.state.autoplayBlocked = false;
                }).catch(() => {
                    // Still blocked, keep waiting for another interaction.
                    document.addEventListener('click', this.boundHandlers.onUserInteraction, { once: true });
                });
            }
        }
    }

    handleVideoPlaying() {
        // Cinematic Transition: Fade poster out only when video actually starts rendering frames
        this.dom.picture.style.opacity = '0';
    }

    handleVisibilityChange() {
        if (document.hidden) {
            this.dom.video.pause();
        } else if (!this.state.isReducedMotion && !this.state.autoplayBlocked && !this.state.isSlowNetwork) {
            this.dom.video.play().catch(() => {});
        }
    }

    handleHeroEnter() {
        if (!this.state.isReducedMotion && !this.state.autoplayBlocked && !this.state.isSlowNetwork) {
            this.dom.video.play().catch(() => {});
        }
    }

    handleHeroExit() {
        this.dom.video.pause();
    }

    // -------------------------------------------------------------------------
    // EVENT DISPATCHERS & HANDLERS
    // -------------------------------------------------------------------------

    handleVideoLoaded() {
        this.state.isVideoLoaded = true;
        this.applyAccessibilityRules(); // Ensure it plays/pauses based on A11y
        this.checkAllReady();
    }

    handleVideoError() {
        console.warn('HeroMedia: Video source missing or codec unsupported. Falling back to static image.');
        this.state.isVideoLoaded = false;
        
        // Hide video, show fallback completely
        this.dom.video.style.display = 'none';
        this.dom.picture.style.opacity = '1';
        
        this.emit('hero:fallbackLoaded');
        this.checkAllReady(); // Proceed even with video error
    }

    handleImageLoaded() {
        this.state.isImageLoaded = true;
        this.emit('hero:imageLoaded');
        this.checkAllReady();
    }

    handleImageError() {
        console.error('HeroMedia: Critical Error. Both Video and Fallback Image failed.');
        this.emit('hero:imageFailed');
        this.checkAllReady(); // Prevent indefinite hanging of the app
    }

    checkAllReady() {
        // We consider media "ready" if the fallback image is loaded. 
        // Video loading asynchronously is fine, we have a poster/fallback.
        if (this.state.isImageLoaded) {
            this.emit('hero:mediaReady');
        }
    }

    emit(eventName) {
        const event = new CustomEvent(eventName);
        this.root.dispatchEvent(event);
    }
}
