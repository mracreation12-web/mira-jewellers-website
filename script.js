/**
 * MIRA JEWELLERS - GLOBAL JAVASCRIPT FOUNDATION
 * --------------------------------------------------
 * Architecture: Enterprise Modular Monolith
 * Syntax: ES2023+
 * Focus: Scalability, Performance, Accessibility
 * --------------------------------------------------
 */

'use strict';

/**
 * ==========================================================================
 * 11. GLOBAL CONFIGURATION
 * ==========================================================================
 * @constant {Object} AppConfig
 * @description Centralized configuration for the entire application ecosystem.
 */
const AppConfig = Object.freeze({
    env: {
        debug: true, // Set to false in production
        version: '1.0.0',
    },
    flags: {
        enableAnimations: true,
        enableAnalytics: false,
    },
    features: {
        // Architecture compatibility flags
        reactHydration: false,
        nextjsRouting: false,
        authEnabled: false,
        aiModulesEnabled: false,
    },
    breakpoints: {
        sm: 640,
        md: 768,
        lg: 1024,
        xl: 1280,
        xxl: 1536,
    },
    storageKeys: {
        theme: 'mira_theme_preference',
        cart: 'mira_cart_data',
        consent: 'mira_cookie_consent',
        auth: 'mira_auth_token',
    },
    api: {
        baseUrl: '/api/v1',
        timeout: 5000,
    },
    theme: {
        light: 'light',
        dark: 'dark',
        system: 'system',
    },
    animation: {
        durationFast: 150,
        durationNormal: 300,
        durationSlow: 500,
    }
});

/**
 * ==========================================================================
 * 10. DEVELOPER UTILITIES & 9. ERROR HANDLING
 * ==========================================================================
 */
const Logger = (() => {
    const isDebug = AppConfig.env.debug;

    const styles = {
        INFO: 'color: #0F66D0; font-weight: bold;',
        WARN: 'color: #D97706; font-weight: bold;',
        ERROR: 'color: #DC2626; font-weight: bold;',
        TRACE: 'color: #737373; font-weight: bold;'
    };

    /**
     * Formats the log message with styling for modern browsers.
     * @param {string} level 
     * @param {string} context 
     * @param {string} message 
     * @returns {Array} Array of arguments to pass to console methods
     */
    const formatMessage = (level, context, message) => [
        `%c[Mira::${context}] ${level}:`,
        styles[level],
        message
    ];

    return {
        info: (context, message, data = null) => {
            if (!isDebug) return;
            console.info(...formatMessage('INFO', context, message), data || '');
        },
        warn: (context, message, data = null) => {
            if (!isDebug) return;
            console.warn(...formatMessage('WARN', context, message), data || '');
        },
        error: (context, message, error = null) => {
            // Errors are always logged to the console
            console.error(...formatMessage('ERROR', context, message), error || '');
            if (!isDebug) {
                // Placeholder: Send payload to monitoring service (Sentry, Datadog)
                // MonitoringService.captureException({ context, message, stack: error?.stack });
            }
        },
        trace: (context, message) => {
            if (!isDebug) return;
            console.trace(...formatMessage('TRACE', context, message));
        }
    };
})();

/**
 * ==========================================================================
 * 6. UTILITY FUNCTIONS
 * ==========================================================================
 */
const Utils = (() => {
    /**
     * Delays execution until wait time has elapsed since the last call.
     * @param {Function} func 
     * @param {number} wait 
     * @returns {Function}
     */
    const debounce = (func, wait) => {
        let timeout;

        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };

            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    /**
     * Ensures a function is only called once every limit milliseconds.
     * @param {Function} func 
     * @param {number} limit 
     * @returns {Function}
     */
    const throttle = (func, limit) => {
        let inThrottle;

        return function (...args) {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;

                setTimeout(() => {
                    inThrottle = false;
                }, limit);
            }
        };
    };

    /**
     * @param {string} selector 
     * @param {HTMLElement|Document} context 
     * @returns {HTMLElement|null}
     */
    const select = (selector, context = document) => context.querySelector(selector);

    /**
     * @param {string} selector 
     * @param {HTMLElement|Document} context 
     * @returns {NodeList}
     */
    const selectAll = (selector, context = document) => context.querySelectorAll(selector);

    /**
     * @param {number} width 
     * @returns {boolean}
     */
    const isMinViewport = (width) => window.innerWidth >= width;

    /**
     * Creates an HTMLElement with specified attributes.
     * @param {string} tag 
     * @param {Object} attributes 
     * @returns {HTMLElement}
     */
    const createElement = (tag, attributes = {}) => {
        const el = document.createElement(tag);
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                el.className = value;
            } else if (key === 'dataset') {
                Object.entries(value).forEach(([dataKey, dataValue]) => {
                    el.dataset[dataKey] = dataValue;
                });
            } else {
                el.setAttribute(key, value);
            }
        });
        return el;
    };

    return {
        debounce,
        throttle,
        select,
        selectAll,
        isMinViewport,
        createElement
    };
})();

/**
 * ==========================================================================
 * 5. EVENT ARCHITECTURE
 * ==========================================================================
 */
const EventManager = (() => {
    const registry = new Map();

    return {
        /**
         * Safely bind an event and store it for cleanup
         * @param {string} id Unique identifier for the event binding
         * @param {HTMLElement|Window|Document} element 
         * @param {string} eventType 
         * @param {Function} handler 
         * @param {boolean|Object} options 
         */
        bind: (id, element, eventType, handler, options = false) => {
            if (!element) {
                Logger.warn('EventManager', `Cannot bind event. Element not found for ID: ${id}`);
                return;
            }
            if (registry.has(id)) {
                Logger.warn('EventManager', `Event ID "${id}" is already bound. Overwriting.`);
                EventManager.unbind(id);
            }
            element.addEventListener(eventType, handler, options);
            registry.set(id, { element, eventType, handler, options });
        },

        /**
         * Unbind a specifically registered event
         * @param {string} id 
         */
        unbind: (id) => {
            if (registry.has(id)) {
                const { element, eventType, handler, options } = registry.get(id);
                element.removeEventListener(eventType, handler, options);
                registry.delete(id);
            }
        },

        /**
         * Unbind all registered events
         */
        unbindAll: () => {
            registry.forEach((value, id) => EventManager.unbind(id));
        }
    };
})();

/**
 * ==========================================================================
 * 3. MODULE ARCHITECTURE (Placeholders)
 * ==========================================================================
 */

/**
 * 4. Theme Foundation Architecture
 */
const ThemeManager = (() => {
    const init = () => {
        Logger.info('ThemeManager', 'Initialized');
        // TODO: Read from StorageManager or matchMedia('(prefers-color-scheme: dark)')
        // TODO: Apply data-theme attribute to document.documentElement
        // TODO: Bind theme toggle UI interactions
    };

    return { init };
})();

const NavigationManager = (() => {
    const init = () => {
        Logger.info('NavigationManager', 'Initialized');

        const menuTrigger = Utils.select('#menu-trigger');
        const mobileDrawer = Utils.select('#mobile-drawer');
        const drawerClose = Utils.select('#drawer-close');
        const drawerOverlay = Utils.select('#drawer-overlay');

        if (!menuTrigger || !mobileDrawer) return;

        const openDrawer = () => {
            // Prevent layout shift by compensating for scrollbar width
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            document.body.style.paddingRight = `${scrollbarWidth}px`;

            menuTrigger.classList.add('active');
            menuTrigger.setAttribute('aria-expanded', 'true');
            mobileDrawer.classList.add('active');
            mobileDrawer.setAttribute('aria-hidden', 'false');
            if (drawerOverlay) drawerOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock body scroll

            AccessibilityManager.trapFocus(mobileDrawer);

            // Move focus into the drawer
            if (drawerClose) {
                // small delay to ensure display:block is rendered and element is focusable
                setTimeout(() => drawerClose.focus(), 50);
            }
        };

        const closeDrawer = () => {
            menuTrigger.classList.remove('active');
            menuTrigger.setAttribute('aria-expanded', 'false');
            mobileDrawer.classList.remove('active');
            mobileDrawer.setAttribute('aria-hidden', 'true');
            if (drawerOverlay) drawerOverlay.classList.remove('active');

            document.body.style.overflow = ''; // Restore body scroll
            document.body.style.paddingRight = '';

            AccessibilityManager.releaseFocus();

            // Return focus to trigger
            menuTrigger.focus();
        };

        EventManager.bind('menu_open_click', menuTrigger, 'click', () => {
            if (mobileDrawer.classList.contains('active')) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });

        if (drawerClose) {
            EventManager.bind('drawer_close_click', drawerClose, 'click', closeDrawer);
        }

        if (drawerOverlay) {
            EventManager.bind('drawer_overlay_click', drawerOverlay, 'click', closeDrawer);
        }

        // Close drawer on ESC keypress
        EventManager.bind('drawer_keypress', document, 'keydown', (e) => {
            if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
                closeDrawer();
            }
        });

        // Close on resize to desktop (breakpoint lg)
        EventManager.bind('drawer_resize', window, 'resize', Utils.debounce(() => {
            if (Utils.isMinViewport(AppConfig.breakpoints.lg) && mobileDrawer.classList.contains('active')) {
                closeDrawer();
            }
        }, 150));
    };

    return { init };
})();

const ScrollManager = (() => {
    const init = () => {
        Logger.info('ScrollManager', 'Initialized');

        const header = Utils.select('#site-header');
        if (!header) return;

        let lastScrollTop = 0;
        const scrollThreshold = 10; // Compress header early for luxury feel
        const hideThreshold = 200;   // Hide header after 200px on scroll down
        let ticking = false;

        const updateScrollState = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            // Compress Header Height & Opacity
            if (scrollTop > scrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Smart Sticky behavior: hide on scroll down, reveal on scroll up
            if (scrollTop > lastScrollTop && scrollTop > hideThreshold) {
                header.classList.add('nav-hidden');
            } else {
                header.classList.remove('nav-hidden');
            }

            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollState);
                ticking = true;
            }
        };

        EventManager.bind('navbar_scroll', window, 'scroll', onScroll, { passive: true });
    };

    return { init };
})();

/**
 * 7. Accessibility Foundation Architecture
 */
const AccessibilityManager = (() => {
    const init = () => {
        Logger.info('AccessibilityManager', 'Initialized');

        // Detect keyboard navigation to only show focus rings when tabbing
        EventManager.bind('a11y_keydown', document.body, 'keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('using-keyboard');
            }
        });

        EventManager.bind('a11y_mousedown', document.body, 'mousedown', () => {
            document.body.classList.remove('using-keyboard');
        });
    };

    /**
     * Trap focus within a specific element (for Modals/Drawers)
     * @param {HTMLElement} element 
     */
    const trapFocus = (element) => {
        const focusableEls = element.querySelectorAll('a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input[type="text"]:not([disabled]), input[type="radio"]:not([disabled]), input[type="checkbox"]:not([disabled]), select:not([disabled])');
        if (focusableEls.length === 0) return;

        const firstFocusableEl = focusableEls[0];
        const lastFocusableEl = focusableEls[focusableEls.length - 1];

        EventManager.bind('focus_trap', element, 'keydown', (e) => {
            const isTabPressed = (e.key === 'Tab' || e.keyCode === 9);

            if (!isTabPressed) {
                return;
            }

            if (e.shiftKey) /* shift + tab */ {
                if (document.activeElement === firstFocusableEl) {
                    lastFocusableEl.focus();
                    e.preventDefault();
                }
            } else /* tab */ {
                if (document.activeElement === lastFocusableEl) {
                    firstFocusableEl.focus();
                    e.preventDefault();
                }
            }
        });
    };

    const releaseFocus = () => {
        EventManager.unbind('focus_trap');
    };

    return { init, trapFocus, releaseFocus };
})();

/**
 * 8. Performance Foundation Architecture
 */
const PerformanceManager = (() => {
    const init = () => {
        Logger.info('PerformanceManager', 'Initialized');
        // TODO: Initialize generic IntersectionObserver for lazy loading media/components
        // TODO: Initialize ResizeObserver for complex dynamic layout calculations
        // TODO: Route changes/page load Web Vitals reporting (LCP, FID, CLS)
    };

    return { init };
})();

const AnimationManager = (() => {
    const init = () => {
        if (!AppConfig.flags.enableAnimations) return;
        Logger.info('AnimationManager', 'Initialized');
        // TODO: Setup scroll-triggered animations using IntersectionObserver
        // TODO: Setup orchestration for micro-interactions
    };

    return { init };
})();

const ModalManager = (() => {
    const init = () => {
        Logger.info('ModalManager', 'Initialized');
        // TODO: Global modal registry mapped by ID
        // TODO: Open/Close state mechanics
        // TODO: Backdrop lifecycle and scroll-locking
    };

    return { init };
})();

const StateManager = (() => {
    const init = () => {
        Logger.info('StateManager', 'Initialized');
        // TODO: Manage global application state (cart context, user auth status)
        // TODO: Implement Pub/Sub or Redux-like pattern for predictable state mutations
    };

    return { init };
})();

const StorageManager = (() => {
    const init = () => {
        Logger.info('StorageManager', 'Initialized');
        // TODO: Safe wrappers for localStorage/sessionStorage with JSON parse/stringify
        // TODO: Quota exceeded error handling
    };

    return { init };
})();

const AnalyticsManager = (() => {
    const init = () => {
        if (!AppConfig.flags.enableAnalytics) return;
        Logger.info('AnalyticsManager', 'Initialized');
        // TODO: DataLayer pushing architecture
        // TODO: Event tracking delegation (clicks, form submissions)
    };

    return { init };
})();

const ComponentRegistry = (() => {
    const init = () => {
        Logger.info('ComponentRegistry', 'Initialized');
        // TODO: Automatically scan DOM for [data-component] attributes
        // TODO: Dynamically import or initialize mapped UI classes (e.g., Carousel, Accordion)
    };

    return { init };
})();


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

    const getTransitionDuration = () => prefersReducedMotion ? 0 : ANNOUNCEMENT_CONFIG.transitionDuration;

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

            if (slides.length <= 1 || !isPlaying) return;

            if (timerRef) {
                clearInterval(timerRef);
            }

            timerRef = setInterval(() => {

                if (!isPaused &&
                    isPlaying &&
                    !isHidden &&
                    !document.hidden) {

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


            if (animate) {
                const duration = getTransitionDuration();
                if (duration > 0 && dom.bar) {
                    dom.bar.style.transition = `margin-top ${duration}ms ease, opacity ${duration}ms ease`;
                    dom.bar.style.opacity = '0';
                }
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

        return {
            init,
            destroy
        };

    })();


    /**
     * ==========================================================================
     * 1. APPLICATION BOOTSTRAP & 2. INITIALIZATION SYSTEM
     * ==========================================================================
     */
    const App = (() => {
        let isInitialized = false;

        /**
         * Core initialization flow
         */
        const init = () => {
            if (isInitialized) {
                Logger.warn('App', 'App is already initialized.');
                return;
            }

            try {
                Logger.info('App', 'Bootstrapping Mira Jewellers Foundation...');

                // 1. Storage & State
                StorageManager.init();
                StateManager.init();

                // 2. Foundation Services & Theme
                AccessibilityManager.init();
                PerformanceManager.init();
                ThemeManager.init();

                // 3. Component Registry
                ComponentRegistry.init();

                // 4. UI & Layout Managers
                AnnouncementManager.init();
                // NavigationManager.init(); // Deactivated in Phase 10
                // ScrollManager.init(); // Deactivated in Phase 10
                ModalManager.init();
                AnimationManager.init();

                // 5. Tracking (Lowest Priority)
                AnalyticsManager.init();

                // Bind global window events
                bindGlobalEvents();

                isInitialized = true;
                Logger.info('App', 'Bootstrap complete. Ready.');

            } catch (error) {
                Logger.error('App', 'Critical failure during initialization.', error);
            }
        };

        /**
         * Bind essential global window/document events
         */
        const bindGlobalEvents = () => {
            // Handle Resize with Debounce
            EventManager.bind('global_resize', window, 'resize', Utils.debounce(() => {
                // Broadcast resize event or update global state if necessary
                Logger.trace('App', 'Window resized.');
            }, 250));

            // Handle offline/online status
            EventManager.bind('global_offline', window, 'offline', () => {
                Logger.warn('App', 'Network connection lost.');
                // TODO: Trigger offline notification UI
            });

            EventManager.bind('global_online', window, 'online', () => {
                Logger.info('App', 'Network connection restored.');
                // TODO: Trigger online notification UI
            });
        };

        /**
         * Graceful teardown (useful for SPAs or hot-reloading)
         */
        const destroy = () => {
            Logger.info('App', 'Tearing down application...');
            EventManager.unbindAll();
            isInitialized = false;
            Logger.info('App', 'Teardown complete.');
        };

        return {
            init,
            destroy,
            config: AppConfig
        };
    })();

    /**
     * ==========================================================================
     * DOM READY BINDING
     * ==========================================================================
     */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', App.init);
    } else {
        // DOM is already ready
        App.init();
    }

    // Expose App globally for debugging (conditionally)
    if (AppConfig.env.debug) {
        window.MiraApp = App;
    }
