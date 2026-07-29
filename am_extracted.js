const AnnouncementManager = (() => {
    let currentIndex = 0;
    let slides = [];
    let isPlaying = false;
    let isPaused = false;
    let timerRef = null;
    let isHidden = false;
    let isTransitioning = false;
    const ANNOUNCEMENT_CONFIG = Object.freeze({
        rotationInterval: 4500,
        transitionDuration: 500,
    });
    // Cached DOM Elements to prevent layout thrashing and unnecessary queries
    const dom = {
        bar: null,
        track: null,
        playBtn: null,
        playIcon: null,
        pauseIcon: null
    };

    Object.seal(dom);

    const prefersReducedMotion =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    isPlaying = !prefersReducedMotion;

    const updateAnnouncementHeight = () => {
        if (!dom.bar || isHidden) return;
        const height = dom.bar.offsetHeight;
        document.documentElement.style.setProperty('--announcement-height', `${height}px`);
    };

    const init = () => {
        Logger.info('AnnouncementManager', 'Initialized');

        dom.bar = Utils.select('#site-announcement-bar');
        if (!dom.bar) return;

        if (sessionStorage.getItem('mira_announcement_closed') === 'true') {
            hideAnnouncementBar(false);
            return;
        }


        slides = Array.from(
            Utils.selectAll('.announcement-slide', dom.bar)
        );

        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === 0);
            slide.setAttribute(
                'aria-hidden',
                index === 0 ? 'false' : 'true'
            );
        });

        if (slides.length <= 1) {
            const controls = Utils.select('.announcement-controls', dom.bar);
            if (controls) controls.style.display = 'none';
            updateAnnouncementHeight();
            return;
        }

        dom.track = Utils.select('#announcement-carousel-track', dom.bar);
        dom.playBtn = Utils.select('#announcement-play-pause', dom.bar);
        if (dom.playBtn) {
            dom.playIcon = Utils.select('.play-icon', dom.playBtn);
            dom.pauseIcon = Utils.select('.pause-icon', dom.playBtn);
        }

        // Respect prefers-reduced-motion for auto-play preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            isPlaying = false;
        }

        updatePlayPauseUI();
        bindEvents();
        updateAnnouncementHeight();

        if (isPlaying) {
            startAutoRotation();
            Logger.info('AnnouncementManager', 'Auto Rotation Started');
        }
    };

    const bindEvents = () => {
        const prevBtn = Utils.select('#announcement-prev', dom.bar);
        const nextBtn = Utils.select('#announcement-next', dom.bar);
        const closeBtn = Utils.select('#announcement-close', dom.bar);

        if (prevBtn) {
            EventManager.bind('ann_prev_click', prevBtn, 'click', () => {
                isPlaying = false;
                updatePlayPauseUI();
                changeSlide(currentIndex - 1);
            });
        }
        if (nextBtn) {
            EventManager.bind('ann_next_click', nextBtn, 'click', () => {
                isPlaying = false;
                updatePlayPauseUI();
                changeSlide(currentIndex + 1);
            });
        }
        if (dom.playBtn) {
            EventManager.bind('ann_playpause_click', dom.playBtn, 'click', togglePlayPause);
        }
        if (closeBtn) {
            EventManager.bind('ann_close_click', closeBtn, 'click', () => hideAnnouncementBar(true));
        }

        EventManager.bind('ann_mouseenter', dom.bar, 'mouseenter', () => { isPaused = true; });
        EventManager.bind('ann_mouseleave', dom.bar, 'mouseleave', () => { isPaused = false; });
        EventManager.bind('ann_focusin', dom.bar, 'focusin', () => { isPaused = true; });
        EventManager.bind('ann_focusout', dom.bar, 'focusout', () => { isPaused = false; });

        EventManager.bind('ann_keydown', dom.bar, 'keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                isPlaying = false;
                updatePlayPauseUI();
                changeSlide(currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                isPlaying = false;
                updatePlayPauseUI();
                changeSlide(currentIndex + 1);
            } else if (e.key === 'Escape') {
                hideAnnouncementBar(true);
                const header = Utils.select('#site-header');
                if (header) {
                    header.setAttribute('tabindex', '-1');
                    header.focus();
                }
            }
        });

        // Page Visibility API
        EventManager.bind('ann_visibility', document, 'visibilitychange', () => {
            isPaused = document.hidden;
        });

        // Responsive height recalculation
        EventManager.bind('ann_resize', window, 'resize', Utils.debounce(updateAnnouncementHeight, 150));
    };

    const updatePlayPauseUI = () => {
        if (!dom.playBtn) return;

        dom.playBtn.setAttribute('aria-pressed', isPlaying ? 'false' : 'true');

        if (isPlaying) {
            if (dom.playIcon) dom.playIcon.style.display = 'none';
            if (dom.pauseIcon) dom.pauseIcon.style.display = '';
            if (dom.track) dom.track.setAttribute('aria-live', 'off');
        } else {
            if (dom.playIcon) dom.playIcon.style.display = '';
            if (dom.pauseIcon) dom.pauseIcon.style.display = 'none';
            if (dom.track) dom.track.setAttribute('aria-live', 'polite');
        }
    };

    const togglePlayPause = () => {
        isPlaying = !isPlaying;
        updatePlayPauseUI();
        if (isPlaying) {
            startAutoRotation();
        } else {
            if (timerRef) {
                clearInterval(timerRef);
                timerRef = null;
            }
        }
    };

    const changeSlide = (newIndex) => {
        if (slides.length <= 1 || isHidden || isTransitioning) return;

        isTransitioning = true;
        const oldSlide = slides[currentIndex];

        // Wrap index using modulo to prevent out of bounds
        currentIndex = (newIndex % slides.length + slides.length) % slides.length;

        const newSlide = slides[currentIndex];
        if (oldSlide === newSlide) {
            isTransitioning = false;
            return;
        }

        const duration = getTransitionDuration();

        if (duration === 0) {
            // Immediate transition for reduced-motion
            oldSlide.style.display = 'none';
            oldSlide.classList.remove('active');
            oldSlide.setAttribute('aria-hidden', 'true');

            newSlide.style.display = '';
            newSlide.classList.add('active');
            newSlide.setAttribute('aria-hidden', 'false');

            isTransitioning = false;
            Logger.info('AnnouncementManager', 'Slide Changed');
            return;
        }

        oldSlide.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
        oldSlide.style.opacity = '0';
        oldSlide.style.transform = 'translateY(-4px)';
        oldSlide.setAttribute('aria-hidden', 'true');

        setTimeout(() => {
            oldSlide.style.display = 'none';
            oldSlide.classList.remove('active');
            oldSlide.style.transform = '';

            newSlide.style.transition = 'none';
            newSlide.style.opacity = '0';
            newSlide.style.transform = 'translateY(4px)';
            newSlide.style.display = '';
            newSlide.classList.add('active');
            newSlide.setAttribute('aria-hidden', 'false');

            // Force reflow
            void newSlide.offsetWidth;

            newSlide.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
            newSlide.style.opacity = '1';
            newSlide.style.transform = 'translateY(0)';

            setTimeout(() => {
                isTransitioning = false;
                Logger.info('AnnouncementManager', 'Slide Changed');
            }, duration);
        }, duration);
    };

    const startAutoRotation = () => {
        if (slides.length <= 1) return;

        // Prevent duplicate timers
        if (timerRef) {
            clearInterval(timerRef);
        }

        timerRef = setInterval(() => {

            Logger.info(
                'AnnouncementManager',
                `Rotation Tick: ${currentIndex}`
            );

            if (!isPaused && isPlaying && !isHidden && !document.hidden) {
                changeSlide(currentIndex + 1);
            }

        }, ANNOUNCEMENT_CONFIG.rotationInterval);
    };

    const hideAnnouncementBar = (animate = true) => {
        isHidden = true;
        sessionStorage.setItem('mira_announcement_closed', 'true');
        document.documentElement.style.setProperty('--announcement-height', '0px');

        if (timerRef) {
            clearInterval(timerRef);
            timerRef = null;
        }

        const hideComplete = () => {
            if (dom.bar) {
                dom.bar.style.display = 'none';
                dom.bar.setAttribute('aria-hidden', 'true');
            }
            document.body.classList.add('announcement-closed');
            Logger.info('AnnouncementManager', 'Announcement Hidden');
        };

        const duration = getTransitionDuration();

        if (animate && duration > 0 && dom.bar) {
            dom.bar.style.transition = `margin-top ${duration}ms ease, opacity ${duration}ms ease`;
            dom.bar.style.opacity = '0';
            dom.bar.style.marginTop = `-${dom.bar.offsetHeight}px`;
            setTimeout(hideComplete, duration);
        } else {
            hideComplete();
        }
    };

    const destroy = () => {
        if (timerRef) {
            clearInterval(timerRef);
            timerRef = null;
        }

        ['ann_prev_click', 'ann_next_click', 'ann_playpause_click', 'ann_close_click',
            'ann_mouseenter', 'ann_mouseleave', 'ann_focusin', 'ann_focusout',
            'ann_keydown', 'ann_visibility', 'ann_resize'].forEach(id => EventManager.unbind(id));

        currentIndex = 0;
        slides = [];
        isPlaying = false;
        isPaused = false;
        isHidden = false;
        isTransitioning = false;
        dom.bar = null;
        dom.track = null;
        dom.playBtn = null;
        dom.playIcon = null;
        dom.pauseIcon = null;

        Logger.info('AnnouncementManager', 'Destroyed');
    };

    return { init, destroy };
})();