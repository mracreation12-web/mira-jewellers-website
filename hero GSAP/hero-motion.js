/**
 * MIRA JEWELLERS — HERO MOTION LAYER
 * GSAP Enterprise Architecture
 *
 * Centralized Master Timeline Orchestrator.
 * Decoupled from application state (managed by HeroController).
 * Decoupled from DOM querying (managed by HeroMotionDOM).
 * Decoupled from Event logic (managed by HeroMotionEvents).
 * Decoupled from Accessibility (managed by HeroMotionAccessibility).
 */

import { HeroMotionDOM } from './hero-motion-dom.js';
import { HeroMotionEvents } from './hero-motion-events.js';
import { HeroMotionAccessibility } from './hero-motion-accessibility.js';
import { HeroMotionPerformance } from './hero-motion-performance.js';

// -------------------------------------------------------------------------
// 1. LOGGING & PLUGINS
// -------------------------------------------------------------------------

class TimelineLogger {
    static log(level, message, data = '') {
        const timestamp = new Date().toISOString();
        const prefix = `[${timestamp}] [MIRA-HERO-MOTION] [${level}]`;
        if (level === 'ERROR') {
            console.error(prefix, message, data);
        } else if (level === 'WARNING') {
            console.warn(prefix, message, data);
        } else {
            console.log(prefix, message, data);
        }
    }
    static info(msg, data) { this.log('INFO', msg, data); }
    static warn(msg, data) { this.log('WARNING', msg, data); }
    static error(msg, data) { this.log('ERROR', msg, data); }
    static success(msg, data) { this.log('SUCCESS', msg, data); }
    static debug(msg, data) { this.log('DEBUG', msg, data); }
}

class HeroPluginLoader {
    static registeredPlugins = new Set();
    static validateAndRegister(...plugins) {
        plugins.forEach(plugin => {
            if (!plugin) {
                TimelineLogger.warn(`Plugin Registration: A requested plugin is undefined or missing.`);
                return;
            }
            if (typeof plugin !== 'object' || !plugin.name) {
                TimelineLogger.warn(`Plugin Registration: Invalid plugin format.`);
                return;
            }
            if (this.registeredPlugins.has(plugin.name)) {
                TimelineLogger.info(`Plugin Registration: ${plugin.name} is already registered.`);
                return;
            }

            try {
                gsap.registerPlugin(plugin);
                this.registeredPlugins.add(plugin.name);
                TimelineLogger.success(`Registered GSAP Plugin: ${plugin.name}`);
            } catch (error) {
                TimelineLogger.error(`Plugin Registration: Failed to register ${plugin.name}`, error);
            }
        });
    }

    // Backwards compatibility
    static registerPlugin(...plugins) {
        this.validateAndRegister(...plugins);
    }
}

// -------------------------------------------------------------------------
// 2. CONSTANTS & RESPONSIVE MOTION TOKENS
// -------------------------------------------------------------------------

const HeroTimelineLabels = Object.freeze({
    INIT: 'hero:init',
    MEDIA_READY: 'hero:mediaReady',
    GRADIENT: 'hero:gradient',
    TITLE: 'hero:title',
    SUBTITLE: 'hero:subtitle',
    CTA: 'hero:cta',
    BADGE: 'hero:badge',
    SCROLL: 'hero:scroll',
    AMBIENT: 'hero:ambient',
    IDLE: 'hero:idle',
    EXIT: 'hero:exit',
    DESTROY: 'hero:destroy'
});

const MotionEventsDictionary = Object.freeze({
    HERO_INIT: 'hero:init',
    HERO_READY: 'hero:ready',
    HERO_ENTER: 'hero:enter',
    HERO_INTRO: 'hero:intro',
    HERO_MEDIA_READY: 'hero:mediaReady',
    HERO_ANIMATION_START: 'hero:animationStart',
    HERO_ANIMATION_END: 'hero:animationEnd',
    HERO_AMBIENT_START: 'hero:ambient:start',
    HERO_AMBIENT_STOP: 'hero:ambient:stop',
    HERO_SCROLL_START: 'hero:scroll:start',
    HERO_SCROLL_END: 'hero:scroll:end',
    TIMELINE_CREATED: 'timeline:created',
    TIMELINE_READY: 'timeline:ready',
    TIMELINE_PLAYING: 'timeline:playing',
    TIMELINE_PAUSED: 'timeline:paused',
    TIMELINE_COMPLETED: 'timeline:completed',
    TIMELINE_DESTROYED: 'timeline:destroyed',
    SCROLL_START: 'scroll:start',
    SCROLL_UPDATE: 'scroll:update',
    SCROLL_END: 'scroll:end',
    SCROLL_ENTER: 'scroll:enter',
    SCROLL_LEAVE: 'scroll:leave',
    PERFORMANCE_WARNING: 'performance:warning',
    PERFORMANCE_BUDGET_EXCEEDED: 'performance:budgetExceeded',
    SCENE_ENTER: 'scene:enter',
    SCENE_EXIT: 'scene:exit',
    SCENE_TRANSITION: 'scene:transition',
    THEME_CHANGED: 'theme:changed',
    DEVICE_CHANGED: 'device:changed',
    MOTION_CHANGED: 'motion:changed',
    REFRESH_START: 'refresh:start',
    REFRESH_END: 'refresh:end'
});

/**
 * Enterprise Responsive Motion Design System.
 * Tailors timing, distance, scaling, and easing dynamically.
 * @param {boolean} isDesktop - Active media query match.
 */
function getMotionTokens(isDesktop) {
    return Object.freeze({
        Duration: {
            XSLOW: isDesktop ? 2.4 : 1.8,
            SLOW: isDesktop ? 1.8 : 1.4,
            NORMAL: isDesktop ? 1.1 : 0.8,
            FAST: isDesktop ? 0.8 : 0.6,
            XFAST: isDesktop ? 0.4 : 0.3
        },
        Delay: {
            NONE: 0,
            SHORT: isDesktop ? 0.12 : 0.08,
            NORMAL: isDesktop ? 0.3 : 0.2,
            LONG: isDesktop ? 0.8 : 0.6
        },
        Ease: {
            LUXURY_OUT: 'power3.out',
            LUXURY_INOUT: 'power2.inOut',
            DEFAULT: 'power2.out',
            LINEAR: 'none',
            AMBIENT: 'sine.inOut',
            ELEGANT: 'expo.out',
            BOUNCE_SUBTLE: 'back.out(1.2)'
        },
        Distance: {
            HEADLINE: isDesktop ? 36 : 18,
            PARAGRAPH: isDesktop ? 24 : 12,
            CTA: isDesktop ? 20 : 10,
            BADGE: isDesktop ? 16 : 8,
            SCROLL: isDesktop ? 12 : 6,
            FLOAT_HEADLINE: isDesktop ? -4 : -2,
            FLOAT_SCROLL: isDesktop ? -8 : -4,
            REVEAL_LONG: isDesktop ? 100 : 50,
            REVEAL_SHORT: isDesktop ? 20 : 10
        },
        Scale: {
            BREATHING_START: isDesktop ? 1.05 : 1.025,
            BREATHING_END: 1.00,
            DRIFT: isDesktop ? 1.025 : 1.012,
            POP: isDesktop ? 1.1 : 1.05
        },
        Opacity: {
            HIDDEN: 0,
            VISIBLE: 1,
            AMBIENT_DARK: 0.45,
            AMBIENT_LIGHT: 0.35,
            SEMI: 0.5
        },
        Blur: {
            HEAVY: isDesktop ? '20px' : '10px',
            MEDIUM: isDesktop ? '10px' : '5px',
            LIGHT: isDesktop ? '4px' : '2px',
            NONE: '0px'
        },
        Rotation: {
            SUBTLE: isDesktop ? 3 : 2,
            MODERATE: isDesktop ? 15 : 10,
            DRAMATIC: isDesktop ? 45 : 30,
            NONE: 0
        },
        Perspective: {
            DEEP: 1200,
            NORMAL: 800,
            FLAT: 0
        },
        TransformOrigin: {
            CENTER: '50% 50%',
            TOP: '50% 0%',
            BOTTOM: '50% 100%',
            LEFT: '0% 50%',
            RIGHT: '100% 50%'
        },
        ClipPath: {
            HIDDEN_TOP: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
            HIDDEN_BOTTOM: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
            HIDDEN_LEFT: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
            HIDDEN_RIGHT: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
            VISIBLE: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
        },
        Skew: {
            SUBTLE: 2,
            MODERATE: 5,
            NONE: 0
        },
        Filter: {
            SEPIA_ON: 'sepia(100%)',
            SEPIA_OFF: 'sepia(0%)',
            GRAYSCALE_ON: 'grayscale(100%)',
            GRAYSCALE_OFF: 'grayscale(0%)'
        },
        Stagger: {
            FAST: 0.05,
            NORMAL: 0.1,
            SLOW: 0.2
        },
        ScrollDepth: {
            SHALLOW: '20%',
            MEDIUM: '50%',
            DEEP: '100%'
        },
        Multipliers: {
            MOBILE: 0.8,
            TABLET: 0.9,
            HIGH_DPR: 1.0,
            LOW_END: 1.2
        }
    });
}

const PerformanceTokens = Object.freeze({
    GPU: true,
    willChange: 'transform, opacity',
    force3D: 'auto',
    lazy: true
});

class MotionThemeManager {
    static THEMES = ['Luxury', 'Editorial', 'Minimal', 'Accessibility', 'Performance', 'Fast', 'Premium'];

    constructor(eventsLayer) {
        this.eventsLayer = eventsLayer;
        this.currentTheme = this.loadTheme();
    }
    loadTheme() {
        if (typeof window !== 'undefined' && window.localStorage) {
            const saved = window.localStorage.getItem('mira_motion_theme');
            if (saved && MotionThemeManager.THEMES.includes(saved)) {
                return saved;
            }
        }
        return 'Luxury';
    }
    saveTheme(theme) {
        if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.setItem('mira_motion_theme', theme);
        }
    }
    setTheme(theme) {
        if (theme === this.currentTheme) return;
        if (MotionThemeManager.THEMES.includes(theme)) {
            this.currentTheme = theme;
            this.saveTheme(theme);
            TimelineLogger.info(`Motion Theme changed to: ${theme}`);
            if (this.eventsLayer) {
                this.eventsLayer.emit(MotionEventsDictionary.THEME_CHANGED, { theme });
            }
        } else {
            TimelineLogger.warn(`Invalid theme requested: ${theme}`);
        }
    }
    applyThemeOverrides(tokens) {
        const overridden = JSON.parse(JSON.stringify(tokens));

        switch (this.currentTheme) {
            case 'Fast':
            case 'Performance':
                Object.keys(overridden.Duration).forEach(k => overridden.Duration[k] *= 0.5);
                Object.keys(overridden.Delay).forEach(k => overridden.Delay[k] *= 0.5);
                break;
            case 'Accessibility':
                Object.keys(overridden.Duration).forEach(k => overridden.Duration[k] *= 0.1);
                break;
            case 'Editorial':
                overridden.Ease.LUXURY_OUT = 'expo.out';
                break;
            case 'Minimal':
                Object.keys(overridden.Distance).forEach(k => overridden.Distance[k] = 0);
                Object.keys(overridden.Scale).forEach(k => overridden.Scale[k] = 1);
                break;
        }
        return overridden;
    }
}

class MotionPresetLibrary {
    constructor(tokens) {
        this.tokens = tokens;
    }

    get LuxuryFadeUp() {
        return { opacity: this.tokens.Opacity.VISIBLE, y: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT, force3D: PerformanceTokens.force3D };
    }
    get LuxuryFadeDown() {
        return { opacity: this.tokens.Opacity.VISIBLE, y: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT, force3D: PerformanceTokens.force3D };
    }
    get LuxuryRevealLeft() {
        return { opacity: this.tokens.Opacity.VISIBLE, x: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT, force3D: PerformanceTokens.force3D };
    }
    get LuxuryRevealRight() {
        return { opacity: this.tokens.Opacity.VISIBLE, x: 0, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT, force3D: PerformanceTokens.force3D };
    }
    get LuxuryScaleReveal() {
        return { opacity: this.tokens.Opacity.VISIBLE, scale: 1, duration: this.tokens.Duration.SLOW, ease: this.tokens.Ease.LUXURY_OUT, force3D: PerformanceTokens.force3D };
    }
    get EditorialClipReveal() {
        return { opacity: this.tokens.Opacity.VISIBLE, y: 0, clipPath: this.tokens.ClipPath.VISIBLE, duration: this.tokens.Duration.NORMAL, ease: this.tokens.Ease.LUXURY_OUT, force3D: PerformanceTokens.force3D };
    }
    get MaskReveal() {
        return this.EditorialClipReveal;
    }
    get LuxuryFloat() {
        return { y: this.tokens.Distance.FLOAT_HEADLINE, duration: 6, yoyo: true, repeat: -1, ease: this.tokens.Ease.AMBIENT, force3D: PerformanceTokens.force3D };
    }
    get LuxuryBreathing() {
        return { scale: this.tokens.Scale.DRIFT, duration: 10, yoyo: true, repeat: -1, ease: this.tokens.Ease.AMBIENT, force3D: PerformanceTokens.force3D };
    }
    get CTAReveal() {
        return { opacity: this.tokens.Opacity.VISIBLE, y: 0, duration: this.tokens.Duration.FAST + 0.2, ease: this.tokens.Ease.LUXURY_OUT, force3D: PerformanceTokens.force3D };
    }
    get TrustReveal() {
        return { opacity: this.tokens.Opacity.VISIBLE, y: 0, duration: this.tokens.Duration.FAST, ease: this.tokens.Ease.DEFAULT, force3D: PerformanceTokens.force3D };
    }
    get ScrollReveal() {
        return { opacity: this.tokens.Opacity.VISIBLE, y: 0, duration: this.tokens.Duration.FAST + 0.2, ease: this.tokens.Ease.DEFAULT, force3D: PerformanceTokens.force3D };
    }
    get HeroExit() {
        return { opacity: this.tokens.Opacity.HIDDEN, duration: this.tokens.Duration.FAST, ease: this.tokens.Ease.LINEAR, force3D: PerformanceTokens.force3D };
    }
}

// -------------------------------------------------------------------------
// 2.5 ANIMATION FACTORIES & STRATEGIES
// -------------------------------------------------------------------------

class AnimationStrategy {
    constructor(tokens, qualityLevel, isReduced) {
        this.tokens = tokens;
        this.qualityLevel = qualityLevel;
        this.isReduced = isReduced;
    }
    build() { return {}; }
}

class FadeStrategy extends AnimationStrategy {
    build(config = {}) {
        const { duration = 'NORMAL', ease = 'LUXURY_OUT', y = 0, opacity = 'VISIBLE', stagger = 0 } = config;
        if (this.isReduced) {
            return { opacity: this.tokens.Opacity.VISIBLE, duration: this.tokens.Duration.XFAST, ease: this.tokens.Ease.LINEAR, stagger: stagger ? this.tokens.Delay.SHORT : 0 };
        }
        return {
            opacity: this.tokens.Opacity[opacity],
            y: typeof y === 'string' ? this.tokens.Distance[y] : y,
            duration: this.tokens.Duration[duration],
            ease: this.tokens.Ease[ease],
            stagger: stagger ? this.tokens.Stagger[stagger] : 0,
            force3D: PerformanceTokens.force3D
        };
    }
}

class ClipStrategy extends AnimationStrategy {
    build(config = {}) {
        if (this.isReduced) return new FadeStrategy(this.tokens, this.qualityLevel, this.isReduced).build(config);
        const { duration = 'NORMAL', ease = 'LUXURY_OUT', y = 0, clipPath = 'VISIBLE' } = config;
        return {
            opacity: this.tokens.Opacity.VISIBLE,
            y: typeof y === 'string' ? this.tokens.Distance[y] : y,
            clipPath: this.tokens.ClipPath[clipPath],
            duration: this.tokens.Duration[duration],
            ease: this.tokens.Ease[ease],
            force3D: PerformanceTokens.force3D
        };
    }
}

class ScaleStrategy extends AnimationStrategy {
    build(config = {}) {
        if (this.isReduced) return new FadeStrategy(this.tokens, this.qualityLevel, this.isReduced).build(config);
        const { duration = 'SLOW', ease = 'LUXURY_OUT', scale = 'BREATHING_END' } = config;
        return {
            opacity: this.tokens.Opacity.VISIBLE,
            scale: this.tokens.Scale[scale],
            duration: this.tokens.Duration[duration],
            ease: this.tokens.Ease[ease],
            force3D: PerformanceTokens.force3D
        };
    }
}

class FloatStrategy extends AnimationStrategy {
    build(config = {}) {
        if (this.isReduced || this.qualityLevel === 'BatterySaver') return {};
        const { distance = 'FLOAT_HEADLINE', duration = 6 } = config;
        return {
            y: this.tokens.Distance[distance],
            duration,
            yoyo: true,
            repeat: -1,
            ease: this.tokens.Ease.AMBIENT,
            force3D: PerformanceTokens.force3D
        };
    }
}

class BreathingStrategy extends AnimationStrategy {
    build(config = {}) {
        if (this.isReduced || this.qualityLevel === 'BatterySaver') return {};
        const { scale = 'DRIFT', duration = 10 } = config;
        return {
            scale: this.tokens.Scale[scale],
            duration,
            yoyo: true,
            repeat: -1,
            ease: this.tokens.Ease.AMBIENT,
            force3D: PerformanceTokens.force3D
        };
    }
}

class AmbientStrategy extends AnimationStrategy {
    build(config = {}) {
        if (this.isReduced || this.qualityLevel === 'BatterySaver') return {};
        const { opacity = 'AMBIENT_LIGHT', duration = 8 } = config;
        return {
            opacity: this.tokens.Opacity[opacity],
            duration,
            yoyo: true,
            repeat: -1,
            ease: this.tokens.Ease.AMBIENT
        };
    }
}

class AnimationRecipe {
    constructor(factory) {
        this.factory = factory;
    }
    get(name) {
        switch (name) {
            case 'LuxuryHeroIntro':
                return this.factory.buildStrategy('ScaleStrategy', { scale: 'BREATHING_END', duration: 'XSLOW' });
            case 'LuxuryMediaAmbient':
                return this.factory.buildStrategy('BreathingStrategy', { scale: 'DRIFT', duration: 10 });
            case 'LuxuryOverlayFade':
                return this.factory.buildStrategy('FadeStrategy', { opacity: 'AMBIENT_DARK', duration: 'SLOW', ease: 'LUXURY_INOUT' });
            case 'LuxuryGradientFade':
                return this.factory.buildStrategy('FadeStrategy', { opacity: 'VISIBLE', duration: 'SLOW', ease: 'LUXURY_INOUT' });
            case 'LuxuryOverlayAmbient':
                return this.factory.buildStrategy('AmbientStrategy', { opacity: 'AMBIENT_LIGHT', duration: 8 });
            case 'LuxuryHeadlineReveal':
                return this.factory.buildStrategy('ClipStrategy', { duration: 'NORMAL', y: 0 });
            case 'LuxuryParagraphReveal':
                return this.factory.buildStrategy('FadeStrategy', { duration: 'NORMAL', y: 0, ease: 'LUXURY_OUT' });
            case 'LuxuryHeadlineFloat':
                return this.factory.buildStrategy('FloatStrategy', { distance: 'FLOAT_HEADLINE', duration: 6 });
            case 'LuxuryCTAReveal':
                return this.factory.buildStrategy('FadeStrategy', { duration: 'FAST', y: 0, ease: 'LUXURY_OUT' });
            case 'LuxuryBadgeReveal':
                return this.factory.buildStrategy('FadeStrategy', { duration: 'FAST', y: 0, ease: 'DEFAULT' });
            case 'LuxuryScrollHintReveal':
                return this.factory.buildStrategy('FadeStrategy', { duration: 'FAST', y: 0, ease: 'DEFAULT' });
            case 'LuxuryScrollHintFloat':
                return this.factory.buildStrategy('FloatStrategy', { distance: 'FLOAT_SCROLL', duration: 4 });
            case 'FastFadeOut':
                return this.factory.buildStrategy('FadeStrategy', { opacity: 'HIDDEN', duration: 'FAST', ease: 'LINEAR' });
            case 'ScrollParallaxMedia':
                return { y: -80, scale: 1.06, opacity: 0.1, ease: "none" }; // These are handled by specific scroll triggers so raw GSAP is fine
            case 'ScrollParallaxMediaMobile':
                return { y: -40, scale: 1.06, opacity: 0.1, ease: "none" };
            case 'ScrollParallaxOverlay':
                return { opacity: 0, ease: "none" };
            case 'ScrollParallaxText':
                return { y: -50, opacity: 0, ease: "power2.inOut" };
            case 'ScrollParallaxTextMobile':
                return { y: -25, opacity: 0, ease: "power2.inOut" };
            case 'ScrollParallaxCTA':
                return { y: -30, opacity: 0, stagger: 0.05, ease: "power2.inOut" };
            case 'ScrollParallaxCTAMobile':
                return { y: -15, opacity: 0, stagger: 0.05, ease: "power2.inOut" };
            case 'ScrollParallaxBadge':
                return { y: -20, opacity: 0, ease: "power2.inOut" };
            case 'ScrollParallaxBadgeMobile':
                return { y: -10, opacity: 0, ease: "power2.inOut" };
            case 'ReducedScrollFade':
                return { opacity: 0, ease: "none", stagger: 0.05 };
            default:
                return {};
        }
    }
}

class AnimationFactory {
    constructor(tokens, qualityLevel, isReduced) {
        this.tokens = tokens;
        this.qualityLevel = qualityLevel;
        this.isReduced = isReduced;

        this.strategies = {
            FadeStrategy: new FadeStrategy(tokens, qualityLevel, isReduced),
            ClipStrategy: new ClipStrategy(tokens, qualityLevel, isReduced),
            ScaleStrategy: new ScaleStrategy(tokens, qualityLevel, isReduced),
            FloatStrategy: new FloatStrategy(tokens, qualityLevel, isReduced),
            BreathingStrategy: new BreathingStrategy(tokens, qualityLevel, isReduced),
            AmbientStrategy: new AmbientStrategy(tokens, qualityLevel, isReduced)
        };

        this.recipeBook = new AnimationRecipe(this);
    }

    buildStrategy(strategyName, config) {
        const strategy = this.strategies[strategyName];
        if (strategy) {
            return strategy.build(config);
        }
        return {};
    }

    createRecipe(recipeName) {
        return this.recipeBook.get(recipeName);
    }
}

// -------------------------------------------------------------------------
// 3. REGISTRY & EVENT OBSERVATION
// -------------------------------------------------------------------------

class HeroTimelineRegistry {
    constructor() {
        this.registry = new Map();
    }
    register(name, timeline) {
        if (this.registry.has(name)) {
            TimelineLogger.warn(`Timeline already registered: ${name}. Overwriting...`);
        }
        this.registry.set(name, timeline);
        TimelineLogger.success(`Registered child timeline: ${name}`);
    }
    remove(name) {
        this.registry.delete(name);
    }
    find(name) {
        return this.registry.get(name);
    }
    get(name) {
        return this.registry.get(name);
    }
    playAll() {
        this.registry.forEach(tl => tl.play());
    }
    pauseAll() {
        this.registry.forEach(tl => tl.pause());
    }
    resumeAll() {
        this.registry.forEach(tl => tl.resume());
    }
    killAll() {
        this.registry.forEach(tl => tl.kill());
    }
    refreshAll() {
        this.registry.forEach(tl => tl.invalidate());
    }
    destroyAll() {
        this.registry.forEach(tl => {
            tl.kill();
            tl.clear();
        });
        this.registry.clear();
        TimelineLogger.info('Cleared and destroyed all timelines in registry.');
    }
    getAll() {
        return Array.from(this.registry.entries());
    }
}

class TimelineObserver {
    constructor(eventsLayer) {
        this.events = eventsLayer;
        this.init();
    }
    init() {
        this.events.subscribe('timeline:created', (p) => TimelineLogger.info('Observer: Timeline Created', p));
        this.events.subscribe('timeline:ready', (p) => TimelineLogger.info('Observer: Timeline Ready', p));
        this.events.subscribe('timeline:play', (p) => TimelineLogger.info('Observer: Timeline Play', p));
        this.events.subscribe('timeline:pause', (p) => TimelineLogger.info('Observer: Timeline Paused', p));
        this.events.subscribe('timeline:resume', (p) => TimelineLogger.info('Observer: Timeline Resumed', p));
        this.events.subscribe('timeline:completed', (p) => TimelineLogger.info('Observer: Timeline Completed', p));
        this.events.subscribe('timeline:refresh', (p) => TimelineLogger.info('Observer: Timeline Refreshed', p));
        this.events.subscribe('timeline:destroy', (p) => TimelineLogger.info('Observer: Timeline Destroyed', p));
        this.events.subscribe('timeline:restarted', (p) => TimelineLogger.info('Observer: Timeline Restarted', p));
        this.events.subscribe('timeline:reversed', (p) => TimelineLogger.info('Observer: Timeline Reversed', p));
        this.events.subscribe('timeline:invalidated', (p) => TimelineLogger.info('Observer: Timeline Invalidated', p));
    }
}

class HeroScrollTriggerRegistry {
    constructor() {
        this.registry = new Map();
        this.groups = new Map();
    }
    register(name, trigger, group = 'default') {
        if (this.registry.has(name)) {
            TimelineLogger.warn(`ScrollTrigger already registered: ${name}. Overwriting...`);
        }
        this.registry.set(name, trigger);
        if (!this.groups.has(group)) this.groups.set(group, new Set());
        this.groups.get(group).add(name);
        TimelineLogger.success(`Registered ScrollTrigger: ${name} in group ${group}`);
    }
    unregister(name) {
        const st = this.registry.get(name);
        if (st) {
            st.kill();
            this.registry.delete(name);
            this.groups.forEach(set => set.delete(name));
        }
    }
    destroy() {
        this.registry.forEach(st => st.kill());
        this.registry.clear();
        this.groups.clear();
        TimelineLogger.info('Cleared and destroyed all ScrollTriggers in registry.');
    }
    refresh() { if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh(); }
    invalidate() { this.registry.forEach(st => { if (st.animation) st.animation.invalidate(); }); }
    pause() { this.registry.forEach(st => { if (st.animation) st.animation.pause(); }); }
    resume() { this.registry.forEach(st => { if (st.animation) st.animation.resume(); }); }
    enable() { this.registry.forEach(st => st.enable()); }
    disable() { this.registry.forEach(st => st.disable()); }

    // Advanced Query APIs
    getByName(name) { return this.registry.get(name); }
    findById(id) { return Array.from(this.registry.values()).find(st => st.vars.id === id); }
    findByScene(scene) { return this.groups.get(scene) ? Array.from(this.groups.get(scene)).map(name => this.registry.get(name)) : []; }
    findActive() { return Array.from(this.registry.entries()).filter(([n, st]) => st.isActive); }
    findPinned() { return Array.from(this.registry.entries()).filter(([n, st]) => st.pin); }
    getAll() { return Array.from(this.registry.entries()); }

    // Group APIs
    enableGroup(group) { this.findByScene(group).forEach(st => st.enable()); }
    disableGroup(group) { this.findByScene(group).forEach(st => st.disable()); }
    refreshGroup(group) { this.findByScene(group).forEach(st => st.refresh()); }
    destroyGroup(group) {
        this.findByScene(group).forEach(st => {
            st.kill();
            this.registry.delete(st.vars.id || st);
        });
        this.groups.delete(group);
    }

    metrics() {
        return {
            total: this.registry.size,
            active: this.findActive().length,
            pinned: this.findPinned().length,
            groups: this.groups.size
        };
    }
    serialize() { return this.metrics(); }
    dump() { TimelineLogger.info('ScrollTrigger Registry Dump', this.serialize()); }
    printTree() { console.log(this.serialize()); }
}

class HeroDiagnosticsEngine {
    constructor(controller) {
        this.controller = controller;
        this.refreshCount = 0;
        this.destroyCount = 0;
        this.droppedFrames = 0;
        this.lastTime = typeof performance !== 'undefined' ? performance.now() : 0;
        this.fps = 60;
        this.isMonitoring = false;
        this.memoryTimeline = [];
    }
    trackRefresh() { this.refreshCount++; }
    trackDestroy() { this.destroyCount++; }

    startFPSMonitor() {
        if (this.isMonitoring) return;
        this.isMonitoring = true;
        this.lastTime = performance.now();
        const loop = (now) => {
            if (!this.isMonitoring) return;
            const delta = now - this.lastTime;
            this.fps = Math.round(1000 / delta);
            if (this.fps < 30) this.droppedFrames++;
            this.lastTime = now;
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }

    stopFPSMonitor() {
        this.isMonitoring = false;
    }

    getMetrics() {
        const master = this.controller.getTimeline();
        const children = this.controller.getChildren();
        const activeChildren = children.filter(([n, tl]) => tl.isActive()).length;
        const stRegistry = this.controller.stRegistry;
        const activeST = stRegistry ? stRegistry.findActive().length : 0;

        let memory = 'N/A';
        if (typeof window !== 'undefined' && window.performance && window.performance.memory) {
            memory = Math.round(window.performance.memory.usedJSHeapSize / 1024 / 1024) + 'MB';
            if (this.memoryTimeline.length > 50) this.memoryTimeline.shift();
            this.memoryTimeline.push(window.performance.memory.usedJSHeapSize);
        }

        return {
            masterDuration: master ? master.duration() : 0,
            activeTimelineCount: master && master.isActive() ? 1 : 0,
            activeChildCount: activeChildren,
            activeScrollTriggerCount: activeST,
            playingState: master ? master.isActive() : false,
            pausedState: master ? master.paused() : true,
            currentLabel: master ? master.currentLabel() : '',
            currentProgress: master ? master.progress() : 0,
            currentTime: master ? master.time() : 0,
            fpsEstimate: this.fps,
            droppedFrames: this.droppedFrames,
            refreshCount: this.refreshCount,
            destroyCount: this.destroyCount,
            memorySnapshot: memory
        };
    }

    serialize() { return this.getMetrics(); }
    dump() { TimelineLogger.info('Diagnostics Dump', this.serialize()); }
    printTree() { this.controller.printTree(); }
    export() { return JSON.stringify(this.serialize()); }
    reset() { this.droppedFrames = 0; this.memoryTimeline = []; }
}

class ScrollProgressEngine {
    constructor() {
        this.progress = 0.0;
        this.normalizedProgress = 0.0;
        this.velocity = 0;
        this.direction = 0;
        this.acceleration = 0;
        this.isScrolling = false;
        this.isIdle = true;
        this.isPinned = false;
        this.scrollDepth = 0;
        this.scrollPhase = 'idle';
        this.scrollState = 'idle';
        this.subscribers = new Set();
        this.lastVelocity = 0;
    }
    subscribe(callback) {
        this.subscribers.add(callback);
        return () => this.subscribers.delete(callback);
    }
    update(scrollTriggerInstance) {
        this.progress = scrollTriggerInstance.progress;
        this.normalizedProgress = Math.min(Math.max(this.progress, 0), 1);
        this.velocity = scrollTriggerInstance.getVelocity();
        this.acceleration = this.velocity - this.lastVelocity;
        this.lastVelocity = this.velocity;
        this.direction = scrollTriggerInstance.direction;
        this.isScrolling = Math.abs(this.velocity) > 0;
        this.isIdle = !this.isScrolling;
        this.isPinned = scrollTriggerInstance.pin !== null;
        this.scrollDepth = window.scrollY || document.documentElement.scrollTop;

        if (this.isIdle) this.scrollState = 'idle';
        else this.scrollState = 'scrolling';

        if (this.progress === 0) this.scrollPhase = 'start';
        else if (this.progress === 1) this.scrollPhase = 'end';
        else if (this.progress < 0.2) this.scrollPhase = 'entering';
        else if (this.progress > 0.8) this.scrollPhase = 'exiting';
        else this.scrollPhase = 'active';

        this.subscribers.forEach(cb => cb(this.getState()));
    }
    getState() {
        return Object.freeze({
            progress: this.progress,
            normalizedProgress: this.normalizedProgress,
            velocity: this.velocity,
            acceleration: this.acceleration,
            direction: this.direction,
            isScrolling: this.isScrolling,
            isIdle: this.isIdle,
            isPinned: this.isPinned,
            scrollDepth: this.scrollDepth,
            scrollPhase: this.scrollPhase,
            scrollState: this.scrollState
        });
    }
}

class DeviceCapabilityDetector {
    constructor() {
        this.capabilities = this.detect();

        if (typeof window !== 'undefined') {
            window.addEventListener('orientationchange', () => {
                this.capabilities.portrait = window.innerHeight > window.innerWidth;
                this.capabilities.landscape = window.innerWidth > window.innerHeight;
            }, { passive: true });
        }
    }

    detect() {
        const caps = {
            desktop: window.matchMedia("(min-width: 1025px)").matches,
            laptop: window.matchMedia("(min-width: 1025px) and (max-width: 1440px)").matches,
            tablet: window.matchMedia("(min-width: 768px) and (max-width: 1024px)").matches,
            mobile: window.matchMedia("(max-width: 767px)").matches,
            foldable: window.matchMedia("(screen-spanning: single-fold-vertical)").matches,
            mouse: window.matchMedia("(pointer: fine)").matches,
            touch: ('ontouchstart' in window) || (navigator.maxTouchPoints > 0),
            stylus: window.matchMedia("(any-pointer: fine) and (any-hover: none)").matches,
            keyboard: true,
            dpr: window.devicePixelRatio || 1,
            highDPR: window.devicePixelRatio > 1.5,
            lowDPR: window.devicePixelRatio <= 1,
            retina: window.devicePixelRatio >= 2,
            cpuThreads: navigator.hardwareConcurrency || 4,
            deviceMemory: navigator.deviceMemory || 4,
            gpuAvailability: this.checkWebGLSupport(),
            webglSupport: this.checkWebGLSupport(),
            hardwareAcceleration: true,
            batterySaver: false,
            lowPowerMode: false,
            reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            reducedTransparency: window.matchMedia("(prefers-reduced-transparency: reduce)").matches,
            portrait: window.innerHeight > window.innerWidth,
            landscape: window.innerWidth > window.innerHeight
        };

        if (navigator.getBattery) {
            navigator.getBattery().then(battery => {
                caps.batterySaver = battery.level < 0.2 && !battery.charging;
                caps.lowPowerMode = caps.batterySaver;
            }).catch(() => { });
        }

        return caps;
    }

    checkWebGLSupport() {
        try {
            const canvas = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
        } catch (e) {
            return false;
        }
    }

    get() {
        return Object.freeze({ ...this.capabilities });
    }
}

class SafeAreaManager {
    constructor() {
        this.insets = {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
        };
        this.init();
    }
    init() {
        this.update();
        window.addEventListener('resize', () => this.update(), { passive: true });
    }
    update() {
        const root = document.documentElement;
        this.insets.top = parseFloat(getComputedStyle(root).getPropertyValue('env(safe-area-inset-top)') || 0);
        this.insets.right = parseFloat(getComputedStyle(root).getPropertyValue('env(safe-area-inset-right)') || 0);
        this.insets.bottom = parseFloat(getComputedStyle(root).getPropertyValue('env(safe-area-inset-bottom)') || 0);
        this.insets.left = parseFloat(getComputedStyle(root).getPropertyValue('env(safe-area-inset-left)') || 0);
    }
    getInsets() {
        return Object.freeze({ ...this.insets });
    }
}

class PerformanceBudgetManager {
    constructor(deviceCapabilityDetector) {
        this.detector = deviceCapabilityDetector;
        this.budget = {
            maxRunningTimelines: 10,
            maxRunningScrollTriggers: 5,
            droppedFramesThreshold: 3
        };
        this.qualityLevel = this.determineQualityLevel();
    }
    determineQualityLevel() {
        if (!this.detector) return 'Premium';
        const caps = this.detector.get();
        if (caps.batterySaver) return 'BatterySaver';
        if (caps.deviceMemory < 4 || caps.cpuThreads < 4) return 'Performance';
        if (caps.reducedMotion) return 'Balanced';
        if (caps.desktop && caps.gpuAvailability && caps.deviceMemory >= 8) return 'Ultra';
        return 'Premium';
    }
    getQualityLevel() {
        return this.qualityLevel;
    }
    checkBudget(activeTimelines, activeTriggers) {
        let degraded = false;
        if (activeTimelines > this.budget.maxRunningTimelines || activeTriggers > this.budget.maxRunningScrollTriggers) {
            TimelineLogger.warn('Performance Budget Exceeded: Too many active animations.');
            degraded = true;
            this.qualityLevel = 'Performance'; // Automatically downgrade
        }
        return degraded;
    }
}

class HeroDebugOverlay {
    constructor(diagnosticsEngine, deviceDetector) {
        this.diagnostics = diagnosticsEngine;
        this.deviceDetector = deviceDetector;
        this.overlay = null;
        this.enabled = false; // Never active in production by default
    }
    enable() {
        if (this.enabled) return;
        this.enabled = true;
        this.overlay = document.createElement('div');
        this.overlay.style.cssText = `
            position: fixed; top: 10px; left: 10px; z-index: 9999;
            background: rgba(0,0,0,0.8); color: #00ff00; font-family: monospace;
            padding: 10px; font-size: 11px; pointer-events: none; border: 1px solid #00ff00;
        `;
        document.body.appendChild(this.overlay);
        this.updateLoop();
    }
    disable() {
        this.enabled = false;
        if (this.overlay) {
            this.overlay.remove();
            this.overlay = null;
        }
    }
    updateLoop() {
        if (!this.enabled) return;

        const metrics = this.diagnostics.getMetrics();
        const caps = this.deviceDetector.get();

        this.overlay.innerHTML = `
            <strong>MIRA MOTION ENGINE DIAGNOSTICS</strong><br/>
            Status: ${metrics.playingState ? 'PLAYING' : (metrics.pausedState ? 'PAUSED' : 'IDLE')}<br/>
            Progress: ${metrics.currentProgress.toFixed(3)}<br/>
            Label: ${metrics.currentLabel || 'N/A'}<br/>
            Master Duration: ${metrics.masterDuration.toFixed(2)}s<br/>
            Active Timelines: ${metrics.activeTimelineCount} | Children: ${metrics.activeChildCount}<br/>
            Active ScrollTriggers: ${metrics.activeScrollTriggerCount}<br/>
            Device: ${caps.desktop ? 'Desktop' : (caps.tablet ? 'Tablet' : 'Mobile')}<br/>
            Reduced Motion: ${caps.reducedMotion}<br/>
            Memory: ${metrics.memorySnapshot}
        `;

        requestAnimationFrame(() => this.updateLoop());
    }
}

// -------------------------------------------------------------------------
// 4. MODULAR TIMELINE ABSTRACTS
// -------------------------------------------------------------------------

class HeroTimelineModule {
    constructor(domLayer, isReduced, isDesktop, tokens, animationFactory = null) {
        this.domLayer = domLayer;
        this.isReduced = isReduced;
        this.isDesktop = isDesktop;
        this.tokens = tokens;
        this.factory = animationFactory;
        this.timeline = null;
    }
    create() {
        this.timeline = gsap.timeline();
        this.buildAnimations();
        return this.timeline;
    }
    buildAnimations() {
        // Implemented by subclasses
    }
    destroy() {
        if (this.timeline) {
            this.timeline.kill();
            this.timeline.clear();
            this.timeline = null;
        }
    }
    refresh() {
        if (this.timeline) {
            this.timeline.invalidate();
        }
    }
    labels() {
        return this.timeline ? this.timeline.getLabels() : {};
    }
    debug() {
        return {
            duration: this.timeline ? this.timeline.duration() : 0,
            progress: this.timeline ? this.timeline.progress() : 0
        };
    }
}

class HeroIntroTimeline extends HeroTimelineModule {
    buildAnimations() {
        // Reserved for future page transitions or loader syncing
    }
}

class HeroMediaTimeline extends HeroTimelineModule {
    buildAnimations() {
        const mediaGroup = this.domLayer.getMedia();
        const overlayGroup = this.domLayer.getOverlay();

        if (this.factory) {
            if (mediaGroup.wrapper) this.timeline.to(mediaGroup.wrapper, this.factory.createRecipe('LuxuryHeroIntro'), 0);
            if (overlayGroup.base) this.timeline.to(overlayGroup.base, this.factory.createRecipe('LuxuryOverlayFade'), this.tokens.Delay.NORMAL);
            if (overlayGroup.gradient) this.timeline.to(overlayGroup.gradient, this.factory.createRecipe('LuxuryGradientFade'), this.tokens.Delay.NORMAL);
            return;
        }

        if (this.isReduced) {
            if (mediaGroup.wrapper) {
                this.timeline.to(mediaGroup.wrapper, {
                    opacity: MotionTokens.Opacity.VISIBLE,
                    duration: this.tokens.Duration.XFAST,
                    ease: this.tokens.Ease.LINEAR
                });
            }
        } else {
            if (mediaGroup.wrapper) {
                this.timeline.to(mediaGroup.wrapper, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    scale: this.tokens.Scale.BREATHING_END,
                    duration: this.tokens.Duration.XSLOW,
                    ease: this.tokens.Ease.LUXURY_OUT,
                    force3D: PerformanceTokens.force3D
                }, 0);
            }
            if (overlayGroup.base) {
                this.timeline.to(overlayGroup.base, {
                    opacity: this.tokens.Opacity.AMBIENT_DARK,
                    duration: this.tokens.Duration.SLOW,
                    ease: this.tokens.Ease.LUXURY_INOUT
                }, this.tokens.Delay.NORMAL);
            }
            if (overlayGroup.gradient) {
                this.timeline.to(overlayGroup.gradient, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    duration: this.tokens.Duration.SLOW,
                    ease: this.tokens.Ease.LUXURY_INOUT
                }, this.tokens.Delay.NORMAL);
            }
        }
    }
}

class HeroContentTimeline extends HeroTimelineModule {
    buildAnimations() {
        const contentGroup = this.domLayer.getContent();
        const overlayGroup = this.domLayer.getOverlay();

        if (this.factory) {
            if (overlayGroup.base || overlayGroup.gradient) {
                this.timeline.to([overlayGroup.base, overlayGroup.gradient].filter(Boolean), this.factory.createRecipe('LuxuryGradientFade'), 0);
            }
            if (contentGroup.headline) this.timeline.to(contentGroup.headline, this.factory.createRecipe('LuxuryHeadlineReveal'), 0);
            if (contentGroup.paragraph) this.timeline.to(contentGroup.paragraph, this.factory.createRecipe('LuxuryParagraphReveal'), this.tokens.Delay.NORMAL);
            return;
        }

        if (this.isReduced) {
            if (overlayGroup.base || overlayGroup.gradient) {
                this.timeline.to([overlayGroup.base, overlayGroup.gradient].filter(Boolean), {
                    opacity: this.tokens.Opacity.VISIBLE,
                    duration: this.tokens.Duration.XFAST,
                    ease: this.tokens.Ease.LINEAR
                }, 0);
            }
            if (contentGroup.headline) {
                this.timeline.to(contentGroup.headline, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    duration: this.tokens.Duration.XFAST,
                    ease: this.tokens.Ease.LINEAR
                }, this.tokens.Delay.SHORT);
            }
            if (contentGroup.paragraph) {
                this.timeline.to(contentGroup.paragraph, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    duration: this.tokens.Duration.XFAST,
                    ease: this.tokens.Ease.LINEAR
                }, this.tokens.Delay.SHORT + 0.05);
            }
        } else {
            if (contentGroup.headline) {
                this.timeline.to(contentGroup.headline, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    y: 0,
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                    duration: this.tokens.Duration.NORMAL,
                    ease: this.tokens.Ease.LUXURY_OUT,
                    force3D: PerformanceTokens.force3D
                }, 0);
            }
            if (contentGroup.paragraph) {
                this.timeline.to(contentGroup.paragraph, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    y: 0,
                    duration: this.tokens.Duration.NORMAL - 0.1,
                    ease: this.tokens.Ease.LUXURY_OUT,
                    force3D: PerformanceTokens.force3D
                }, this.tokens.Delay.NORMAL);
            }
        }
    }
}

class HeroCTATimeline extends HeroTimelineModule {
    buildAnimations() {
        const contentGroup = this.domLayer.getContent();

        if (this.factory) {
            if (contentGroup.ctaPrimary) this.timeline.to(contentGroup.ctaPrimary, this.factory.createRecipe('LuxuryCTAReveal'), 0);
            if (contentGroup.ctaSecondary) this.timeline.to(contentGroup.ctaSecondary, this.factory.createRecipe('LuxuryCTAReveal'), this.tokens.Delay.SHORT);
            return;
        }

        if (this.isReduced) {
            this.timeline.to([contentGroup.ctaPrimary, contentGroup.ctaSecondary].filter(Boolean), {
                opacity: this.tokens.Opacity.VISIBLE,
                duration: this.tokens.Duration.XFAST,
                stagger: this.tokens.Delay.SHORT,
                ease: this.tokens.Ease.LINEAR
            });
        } else {
            if (contentGroup.ctaPrimary) {
                this.timeline.to(contentGroup.ctaPrimary, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    y: 0,
                    duration: this.tokens.Duration.FAST + 0.2,
                    ease: this.tokens.Ease.LUXURY_OUT,
                    force3D: PerformanceTokens.force3D
                }, 0);
            }
            if (contentGroup.ctaSecondary) {
                this.timeline.to(contentGroup.ctaSecondary, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    y: 0,
                    duration: this.tokens.Duration.FAST + 0.2,
                    ease: this.tokens.Ease.LUXURY_OUT,
                    force3D: PerformanceTokens.force3D
                }, this.tokens.Delay.SHORT);
            }
        }
    }
}

class HeroBadgeTimeline extends HeroTimelineModule {
    buildAnimations() {
        const contentGroup = this.domLayer.getContent();

        if (this.factory) {
            if (contentGroup.trustBar) this.timeline.to(contentGroup.trustBar, this.factory.createRecipe('LuxuryBadgeReveal'), 0);
            return;
        }

        if (this.isReduced) {
            if (contentGroup.trustBar) {
                this.timeline.to(contentGroup.trustBar, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    duration: this.tokens.Duration.XFAST,
                    ease: this.tokens.Ease.LINEAR
                });
            }
        } else {
            if (contentGroup.trustBar) {
                this.timeline.to(contentGroup.trustBar, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    y: 0,
                    duration: this.tokens.Duration.FAST,
                    ease: this.tokens.Ease.DEFAULT,
                    force3D: PerformanceTokens.force3D
                }, 0);
            }
        }
    }
}

class HeroScrollTimeline extends HeroTimelineModule {
    buildAnimations() {
        const contentGroup = this.domLayer.getContent();

        if (this.factory) {
            if (contentGroup.scrollIndicator) this.timeline.to(contentGroup.scrollIndicator, this.factory.createRecipe('LuxuryScrollHintReveal'), 0);
            return;
        }

        if (this.isReduced) {
            if (contentGroup.scrollIndicator) {
                this.timeline.to(contentGroup.scrollIndicator, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    duration: this.tokens.Duration.XFAST,
                    ease: this.tokens.Ease.LINEAR
                });
            }
        } else {
            if (contentGroup.scrollIndicator) {
                this.timeline.to(contentGroup.scrollIndicator, {
                    opacity: this.tokens.Opacity.VISIBLE,
                    y: 0,
                    duration: this.tokens.Duration.FAST + 0.2,
                    ease: this.tokens.Ease.DEFAULT,
                    force3D: PerformanceTokens.force3D
                }, 0);
            }
        }
    }
}

class HeroAmbientTimeline extends HeroTimelineModule {
    buildAnimations() {
        if (this.isReduced) {
            return;
        }

        const mediaGroup = this.domLayer.getMedia();
        const overlayGroup = this.domLayer.getOverlay();
        const contentGroup = this.domLayer.getContent();

        if (this.factory) {
            if (mediaGroup.wrapper) this.timeline.to(mediaGroup.wrapper, this.factory.createRecipe('LuxuryMediaAmbient'), 0);
            if (overlayGroup.base) this.timeline.to(overlayGroup.base, this.factory.createRecipe('LuxuryOverlayAmbient'), 0.5);
            if (contentGroup.headline) this.timeline.to(contentGroup.headline, this.factory.createRecipe('LuxuryHeadlineFloat'), 0);
            if (contentGroup.scrollIndicator) this.timeline.to(contentGroup.scrollIndicator, this.factory.createRecipe('LuxuryScrollHintFloat'), 0);
            return;
        }

        if (mediaGroup.wrapper) {
            this.timeline.to(mediaGroup.wrapper, {
                scale: this.tokens.Scale.DRIFT,
                duration: 10,
                yoyo: true,
                repeat: -1,
                ease: this.tokens.Ease.AMBIENT,
                force3D: PerformanceTokens.force3D
            }, 0);
        }

        if (overlayGroup.base) {
            this.timeline.to(overlayGroup.base, {
                opacity: this.tokens.Opacity.AMBIENT_LIGHT,
                duration: 8,
                yoyo: true,
                repeat: -1,
                ease: this.tokens.Ease.AMBIENT
            }, 0.5);
        }

        if (contentGroup.headline) {
            this.timeline.to(contentGroup.headline, {
                y: this.tokens.Distance.FLOAT_HEADLINE,
                duration: 6,
                yoyo: true,
                repeat: -1,
                ease: this.tokens.Ease.AMBIENT,
                force3D: PerformanceTokens.force3D
            }, 0);
        }

        if (contentGroup.scrollIndicator) {
            this.timeline.to(contentGroup.scrollIndicator, {
                y: this.tokens.Distance.FLOAT_SCROLL,
                duration: 4,
                yoyo: true,
                repeat: -1,
                ease: this.tokens.Ease.AMBIENT,
                force3D: PerformanceTokens.force3D
            }, 0);
        }
    }
}

class HeroIdleTimeline extends HeroTimelineModule {
    buildAnimations() {
        // Reserved for future custom user mouse idle checks
    }
}

class HeroExitTimeline extends HeroTimelineModule {
    buildAnimations() {
        // Reserved for future route exit transitions
    }
}

// -------------------------------------------------------------------------
// 5. TIMELINE BUILDER
// -------------------------------------------------------------------------

// -------------------------------------------------------------------------
// 4.5 MODULE FACTORY & TIMELINE FACTORY
// -------------------------------------------------------------------------

class ModuleFactory {
    static createModules(domLayer, isReduced, isDesktop, tokens, animationFactory = null) {
        return {
            intro: new HeroIntroTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            media: new HeroMediaTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            content: new HeroContentTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            cta: new HeroCTATimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            badge: new HeroBadgeTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            scroll: new HeroScrollTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            ambient: new HeroAmbientTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            idle: new HeroIdleTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory),
            exit: new HeroExitTimeline(domLayer, isReduced, isDesktop, tokens, animationFactory)
        };
    }
}

class TimelineFactory {
    static createMasterTimeline() {
        const masterTimeline = gsap.timeline({ paused: true });
        masterTimeline.addLabel(HeroTimelineLabels.INIT, 0);
        masterTimeline.addLabel(HeroTimelineLabels.MEDIA_READY, 0.2);
        masterTimeline.addLabel(HeroTimelineLabels.GRADIENT, 0.2);
        masterTimeline.addLabel(HeroTimelineLabels.TITLE, 0.6);
        masterTimeline.addLabel(HeroTimelineLabels.SUBTITLE, 0.8);
        masterTimeline.addLabel(HeroTimelineLabels.CTA, 0.9);
        masterTimeline.addLabel(HeroTimelineLabels.BADGE, 1.2);
        masterTimeline.addLabel(HeroTimelineLabels.SCROLL, 1.5);
        masterTimeline.addLabel(HeroTimelineLabels.AMBIENT, 1.8);
        masterTimeline.addLabel(HeroTimelineLabels.IDLE, 2.0);
        masterTimeline.addLabel(HeroTimelineLabels.EXIT, 2.5);
        masterTimeline.addLabel(HeroTimelineLabels.DESTROY, 3.0);
        return masterTimeline;
    }
}

class HeroTimelineBuilder {
    constructor(domLayer, registry, animationFactory = null) {
        this.domLayer = domLayer;
        this.registry = registry;
        this.animationFactory = animationFactory;
    }

    build(isReduced, isDesktop) {
        const tokens = getMotionTokens(isDesktop);
        TimelineLogger.info('TimelineBuilder: Initiating build sequence...');

        const masterTimeline = TimelineFactory.createMasterTimeline();
        const modules = ModuleFactory.createModules(this.domLayer, isReduced, isDesktop, tokens, this.animationFactory);

        for (const [name, mod] of Object.entries(modules)) {
            const tl = mod.create();
            this.registry.register(name, tl);
        }

        masterTimeline.add(this.registry.get('intro'), HeroTimelineLabels.INIT);
        masterTimeline.add(this.registry.get('media'), HeroTimelineLabels.MEDIA_READY);
        masterTimeline.add(this.registry.get('content'), HeroTimelineLabels.TITLE);
        masterTimeline.add(this.registry.get('cta'), HeroTimelineLabels.CTA);
        masterTimeline.add(this.registry.get('badge'), HeroTimelineLabels.BADGE);
        masterTimeline.add(this.registry.get('scroll'), HeroTimelineLabels.SCROLL);
        masterTimeline.add(this.registry.get('ambient'), HeroTimelineLabels.AMBIENT);
        masterTimeline.add(this.registry.get('idle'), HeroTimelineLabels.IDLE);
        masterTimeline.add(this.registry.get('exit'), HeroTimelineLabels.EXIT);

        TimelineLogger.success('TimelineBuilder: Successfully constructed modular timeline tree.');
        return masterTimeline;
    }
}

// -------------------------------------------------------------------------
// 5.5 FUTURE SCENE PREPARATION
// -------------------------------------------------------------------------

class SceneFactory {
    static createScene(sceneType, domLayer, tokens, animationFactory) {
        switch (sceneType) {
            case 'hero':
                return new SceneNode('hero', domLayer, tokens, animationFactory);
            case 'collections':
                return new SceneNode('collections', domLayer, tokens, animationFactory);
            case 'craftsmanship':
                return new SceneNode('craftsmanship', domLayer, tokens, animationFactory);
            default:
                throw new Error(`Unknown SceneType: ${sceneType}`);
        }
    }
}

class SceneNode {
    constructor(id, domLayer, tokens, animationFactory) {
        this.id = id;
        this.domLayer = domLayer;
        this.tokens = tokens;
        this.factory = animationFactory;
        this.timelineRegistry = new HeroTimelineRegistry();
        this.scrollRegistry = new HeroScrollTriggerRegistry();
        this.masterTimeline = TimelineFactory.createMasterTimeline();
        this.state = 'idle'; // idle, active, exited
    }
    init() { /* Stub for Scene Initialization */ }
    play() { this.masterTimeline.play(); this.state = 'active'; }
    pause() { this.masterTimeline.pause(); }
    destroy() { this.masterTimeline.kill(); this.timelineRegistry.destroy(); this.scrollRegistry.destroy(); this.state = 'destroyed'; }
}

class SceneRegistry {
    constructor() {
        this.scenes = new Map();
        this.activeScene = null;
    }
    register(name, sceneInstance) {
        if (!this.scenes.has(name)) {
            this.scenes.set(name, sceneInstance);
            TimelineLogger.success(`Registered Scene: ${name}`);
        }
    }
    setActive(name) {
        if (this.scenes.has(name)) {
            this.activeScene = this.scenes.get(name);
            TimelineLogger.info(`Active Scene set to: ${name}`);
        }
    }
    get(name) {
        return this.scenes.get(name);
    }
    getAll() {
        return Array.from(this.scenes.values());
    }
    destroyAll() {
        this.scenes.forEach(scene => { if (scene.destroy) scene.destroy(); });
        this.scenes.clear();
        this.activeScene = null;
    }
}

// -------------------------------------------------------------------------
// 6. MASTER CONTROLLER ENGINE
// -------------------------------------------------------------------------

export class HeroMotionController {
    static instances = new WeakMap();

    /**
     * Factory pattern to prevent duplicate initialization.
     * @param {HTMLElement} rootElement - The .site-hero container.
     */
    static init(rootElement) {
        if (!rootElement || typeof gsap === 'undefined') {
            console.warn('HeroMotionController: rootElement or GSAP is missing.');
            return null;
        }

        if (this.instances.has(rootElement)) {
            console.warn('HeroMotionController: Already initialized on this element.');
            return this.instances.get(rootElement);
        }

        const instance = new HeroMotionController(rootElement);
        this.instances.set(rootElement, instance);
        return instance;
    }

    constructor(rootElement) {
        this.root = rootElement;

        // FSM State initialization
        this.state = {
            status: 'Idle', // Idle, Preparing, Building, Ready, Playing, Paused, Completed, Refreshing, Destroyed, Killed
            heroReady: false,
            mediaReady: false
        };

        // Initialize Architectural sub-layers
        this.domLayer = null;
        this.eventsLayer = null;
        this.a11yLayer = null;
        this.perfLayer = null;

        // Registry & builder systems
        this.registry = null;
        this.builder = null;
        this.observer = null;

        // Enterprise Motion Layers
        this.stRegistry = null;
        this.diagnostics = null;
        this.themeManager = null;
        this.scrollProgressEngine = null;
        this.debugOverlay = null;
        this.deviceDetector = null;
        this.safeAreaManager = null;
        this.budgetManager = null;
        this.sceneRegistry = null;

        // Timeline context variables
        this.ctx = null;
        this.mm = null;
        this.masterTimeline = null;

        this.initialize();
    }

    // -------------------------------------------------------------------------
    // LIFECYCLE PIPELINE
    // -------------------------------------------------------------------------

    initialize() {
        if (!this.transitionState('Preparing')) return;

        this.domLayer = HeroMotionDOM.init(this.root);
        this.eventsLayer = HeroMotionEvents.init(this.root, this.domLayer);
        this.a11yLayer = HeroMotionAccessibility.init(this.root, this.domLayer, this.eventsLayer);
        this.perfLayer = HeroMotionPerformance.init(this.root, this.eventsLayer);

        // Core Systems
        this.registry = new HeroTimelineRegistry();

        // Enterprise Layers Integration
        this.stRegistry = new HeroScrollTriggerRegistry();
        this.diagnostics = new HeroDiagnosticsEngine(this);
        this.themeManager = new MotionThemeManager(this.eventsLayer);
        this.scrollProgressEngine = new ScrollProgressEngine();
        this.deviceDetector = new DeviceCapabilityDetector();
        this.safeAreaManager = new SafeAreaManager();
        this.budgetManager = new PerformanceBudgetManager(this.deviceDetector);
        this.debugOverlay = new HeroDebugOverlay(this.diagnostics, this.deviceDetector);
        this.sceneRegistry = new SceneRegistry();

        this.builder = new HeroTimelineBuilder(this.domLayer, this.registry, null);

        this.bindEvents();
        this.validate();
    }

    validate() {
        const hasGSAP = typeof gsap !== 'undefined';
        const hasDOM = !!this.domLayer;
        const hasEvents = !!this.eventsLayer;
        const hasA11y = !!this.a11yLayer;
        const hasPerf = !!this.perfLayer;
        const hasBuilder = !!this.builder;
        const hasRegistry = !!this.registry;
        const hasLabels = !!HeroTimelineLabels;

        if (!hasGSAP || !this.root || !hasDOM || !hasEvents || !hasA11y || !hasPerf || !hasBuilder || !hasRegistry || !hasLabels) {
            TimelineLogger.error('Dependency validation failed. Timeline will be disabled.');
            this.transitionState('Killed');
            return false;
        }

        this.create();
        return true;
    }

    create() {
        if (!this.transitionState('Building')) return;

        // Create Master Context
        this.ctx = this.perfLayer.createContext(this.root);
        this.ctx.add(() => {
            // GSAP Plugin Loader
            HeroPluginLoader.registerPlugin(window.ScrollTrigger);

            // Establish Responsive matchMedia architecture
            this.mm = gsap.matchMedia(this.root);
            this.mm.add({
                isDesktop: "(min-width: 768px)",
                isMobile: "(max-width: 767px)",
                isReduced: "(prefers-reduced-motion: reduce)"
            }, (context) => {
                const isReduced = context.conditions.isReduced;
                const isDesktop = context.conditions.isDesktop;
                const tokens = getMotionTokens(isDesktop);

                // Initialize Enterprise Factory
                this.animationFactory = new AnimationFactory(tokens, this.budgetManager.getQualityLevel(), isReduced);
                this.builder.animationFactory = this.animationFactory;

                TimelineLogger.info(`MatchMedia active. Desktop: ${isDesktop}, ReducedMotion: ${isReduced}`);

                // Initialize properties on DOM elements
                const mediaGroup = this.domLayer.getMedia();
                const contentGroup = this.domLayer.getContent();
                const overlayGroup = this.domLayer.getOverlay();
                this.setInitialStates(isReduced, mediaGroup, contentGroup, overlayGroup, tokens);

                // Build Master Timeline
                this.masterTimeline = this.builder.build(isReduced, isDesktop);

                // Register master timeline with Performance Layer
                this.perfLayer.registerTimeline('master', this.masterTimeline);

                // Connect callbacks to FSM state transitions
                this.masterTimeline.eventCallback('onStart', () => { this.transitionState('Playing'); });
                this.masterTimeline.eventCallback('onComplete', () => { this.transitionState('Completed'); });

                // Check readiness
                this.checkCanPlay();

                // Setup ScrollTrigger Cinematic Experience
                this.setupScrollTrigger(isReduced, isDesktop, tokens, mediaGroup, contentGroup, overlayGroup);

                // Cleanup callback on MatchMedia query change/mismatch
                return () => {
                    TimelineLogger.info('MatchMedia query change: tearing down current timeline context...');
                    if (this.masterTimeline) {
                        this.masterTimeline.kill();
                        this.masterTimeline = null;
                    }
                    if (this.registry) {
                        this.registry.destroyAll();
                    }
                    if (this.stRegistry) {
                        this.stRegistry.destroy();
                    }
                };
            });
        });

        // Initialize Observer to log all FSM transitions
        this.observer = new TimelineObserver(this.eventsLayer);
        this.ready();

        this.eventsLayer.emit('timeline:created', { controller: this });
    }

    setInitialStates(isReduced, mediaGroup, contentGroup, overlayGroup, tokens) {
        if (isReduced) {
            gsap.set(
                [
                    mediaGroup.wrapper,
                    overlayGroup.base,
                    contentGroup.headline,
                    contentGroup.paragraph,
                    contentGroup.ctaPrimary,
                    contentGroup.ctaSecondary,
                    contentGroup.trustBar,
                    contentGroup.scrollIndicator
                ].filter(Boolean),
                { opacity: tokens.Opacity.HIDDEN }
            );
            return;
        }

        // Setup Standard Initial Transforms and Opacity via MotionTokens
        if (mediaGroup.wrapper) gsap.set(mediaGroup.wrapper, { opacity: tokens.Opacity.HIDDEN, scale: tokens.Scale.BREATHING_START });
        if (overlayGroup.base) gsap.set(overlayGroup.base, { opacity: tokens.Opacity.HIDDEN });
        if (overlayGroup.gradient) gsap.set(overlayGroup.gradient, { opacity: tokens.Opacity.HIDDEN });

        if (contentGroup.headline) {
            gsap.set(contentGroup.headline, {
                opacity: tokens.Opacity.HIDDEN,
                y: tokens.Distance.HEADLINE,
                clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
            });
        }
        if (contentGroup.paragraph) gsap.set(contentGroup.paragraph, { opacity: tokens.Opacity.HIDDEN, y: tokens.Distance.PARAGRAPH });
        if (contentGroup.ctaPrimary) gsap.set(contentGroup.ctaPrimary, { opacity: tokens.Opacity.HIDDEN, y: tokens.Distance.CTA });
        if (contentGroup.ctaSecondary) gsap.set(contentGroup.ctaSecondary, { opacity: tokens.Opacity.HIDDEN, y: tokens.Distance.CTA });
        if (contentGroup.trustBar) gsap.set(contentGroup.trustBar, { opacity: tokens.Opacity.HIDDEN, y: tokens.Distance.BADGE });
        if (contentGroup.scrollIndicator) gsap.set(contentGroup.scrollIndicator, { opacity: tokens.Opacity.HIDDEN, y: tokens.Distance.SCROLL });
    }

    setupScrollTrigger(isReduced, isDesktop, tokens, mediaGroup, contentGroup, overlayGroup) {
        if (typeof ScrollTrigger === 'undefined') {
            TimelineLogger.warn('ScrollTrigger is not defined. Skipping ScrollTrigger setup.');
            return;
        }

        TimelineLogger.info('ScrollTrigger: Setting up cinematic scroll transitions...');

        // 1. Hide Scroll Indicator on Scroll
        if (contentGroup.scrollIndicator) {
            const indTrigger = ScrollTrigger.create({
                trigger: this.root,
                start: "top top",
                end: "+=50",
                onLeave: () => {
                    gsap.to(contentGroup.scrollIndicator, {
                        opacity: 0,
                        duration: 0.5,
                        overwrite: "auto",
                        pointerEvents: "none"
                    });
                },
                onEnterBack: () => {
                    gsap.to(contentGroup.scrollIndicator, {
                        opacity: tokens.Opacity.VISIBLE,
                        duration: 0.5,
                        overwrite: "auto",
                        pointerEvents: "auto"
                    });
                }
            });
            this.stRegistry.register('scrollIndicatorTrigger', indTrigger);
        }

        // 2. Cinematic Scroll Pinning and Parallax exit timeline
        const scrollTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: this.root,
                start: "top top",
                end: isDesktop ? "+=100%" : "+=50%",
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    this.scrollProgressEngine.update(self);
                }
            }
        });

        // Register ScrollTrigger instances
        this.registry.register('scrollTriggerExit', scrollTimeline);
        if (scrollTimeline.scrollTrigger) {
            this.stRegistry.register('mainScrollPin', scrollTimeline.scrollTrigger);
        }

        if (isReduced) {
            const elementsToFade = [
                mediaGroup.wrapper,
                overlayGroup.base,
                overlayGroup.gradient,
                contentGroup.headline,
                contentGroup.paragraph,
                contentGroup.ctaPrimary,
                contentGroup.ctaSecondary,
                contentGroup.trustBar
            ].filter(Boolean);

            scrollTimeline.fromTo(elementsToFade, {
                opacity: tokens.Opacity.VISIBLE
            }, {
                opacity: 0,
                ease: "none",
                stagger: 0.05,
                immediateRender: false
            });
            return;
        }

        // Standard Premium Scroll Parallax & Opacity transitions
        if (mediaGroup.wrapper) {
            scrollTimeline.fromTo(mediaGroup.wrapper, {
                y: 0,
                scale: tokens.Scale.BREATHING_END,
                opacity: tokens.Opacity.VISIBLE
            }, {
                y: isDesktop ? -80 : -40,
                scale: 1.06,
                opacity: 0.1,
                ease: "none",
                immediateRender: false
            }, 0);
        }

        if (overlayGroup.base) {
            scrollTimeline.fromTo(overlayGroup.base, {
                opacity: tokens.Opacity.AMBIENT_DARK
            }, {
                opacity: 0,
                ease: "none",
                immediateRender: false
            }, 0);
        }

        if (overlayGroup.gradient) {
            scrollTimeline.fromTo(overlayGroup.gradient, {
                opacity: tokens.Opacity.VISIBLE
            }, {
                opacity: 0,
                ease: "none",
                immediateRender: false
            }, 0);
        }

        if (contentGroup.headline) {
            scrollTimeline.fromTo(contentGroup.headline, {
                y: 0,
                opacity: tokens.Opacity.VISIBLE
            }, {
                y: isDesktop ? -50 : -25,
                opacity: 0,
                ease: "power2.inOut",
                immediateRender: false
            }, 0);
        }

        if (contentGroup.paragraph) {
            scrollTimeline.fromTo(contentGroup.paragraph, {
                y: 0,
                opacity: tokens.Opacity.VISIBLE
            }, {
                y: isDesktop ? -40 : -20,
                opacity: 0,
                ease: "power2.inOut",
                immediateRender: false
            }, 0.1);
        }

        if (contentGroup.ctaPrimary || contentGroup.ctaSecondary) {
            scrollTimeline.fromTo([contentGroup.ctaPrimary, contentGroup.ctaSecondary].filter(Boolean), {
                y: 0,
                opacity: tokens.Opacity.VISIBLE
            }, {
                y: isDesktop ? -30 : -15,
                opacity: 0,
                stagger: 0.05,
                ease: "power2.inOut",
                immediateRender: false
            }, 0.15);
        }

        if (contentGroup.trustBar) {
            scrollTimeline.fromTo(contentGroup.trustBar, {
                y: 0,
                opacity: tokens.Opacity.VISIBLE
            }, {
                y: isDesktop ? -20 : -10,
                opacity: 0,
                ease: "power2.inOut",
                immediateRender: false
            }, 0.2);
        }
    }

    bindEvents() {
        this.eventsLayer.subscribe('hero:ready', () => this.handleHeroReady());
        this.eventsLayer.subscribe('hero:mediaReady', () => this.handleMediaReady());
        this.eventsLayer.subscribe('hero:imageLoaded', () => this.handleImageLoaded());
        this.eventsLayer.subscribe('media:play', () => this.handleVideoStarted());
        this.eventsLayer.subscribe('media:pause', () => this.handleVideoPaused());
        this.eventsLayer.subscribe('hero:visibilityChange', (payload) => this.handleVisibilityChanged(payload));
        this.eventsLayer.subscribe('hero:resize', () => this.handleResize());
        this.eventsLayer.subscribe('hero:motionPreferenceChanged', (payload) => this.handleMotionPreferenceChanged(payload));
    }

    // -------------------------------------------------------------------------
    // EVENT HANDLERS
    // -------------------------------------------------------------------------

    handleHeroReady() {
        this.state.heroReady = true;
        this.checkCanPlay();
    }

    handleMediaReady() {
        this.state.mediaReady = true;
        this.checkCanPlay();
    }

    handleImageLoaded() {
        TimelineLogger.info('Fallback image loaded successfully.');
    }

    handleVideoStarted() {
        TimelineLogger.info('Background video started playback.');
    }

    handleVideoPaused() {
        TimelineLogger.info('Background video paused.');
    }

    handleVisibilityChanged(payload) {
        const visible = payload.state === 'visible';
        if (visible) {
            this.resume();
        } else {
            this.pause();
        }
    }

    handleResize() {
        this.refresh();
    }

    handleMotionPreferenceChanged(payload) {
        TimelineLogger.info(`Reduced motion preference changed to: ${payload.reduced}`);
        this.refresh();
    }

    checkCanPlay() {
        if (this.state.status !== 'Ready') return;

        if (this.state.heroReady && this.state.mediaReady) {
            this.play();
        }
    }

    // -------------------------------------------------------------------------
    // PUBLIC CONTROL ENGINE & DEBUG API
    // -------------------------------------------------------------------------

    ready() {
        this.transitionState('Ready');
        this.checkCanPlay();
    }

    play() {
        if (this.masterTimeline) {
            requestAnimationFrame(() => {
                this.masterTimeline.play();
            });
        }
    }

    pause() {
        if (this.masterTimeline) {
            this.masterTimeline.pause();
        }
    }

    resume() {
        if (this.masterTimeline) {
            this.masterTimeline.resume();
        }
    }

    restart() {
        if (this.masterTimeline) {
            this.masterTimeline.restart();
            this.eventsLayer.emit('timeline:restarted', { state: 'Playing' });
        }
    }

    reverse() {
        if (this.masterTimeline) {
            this.masterTimeline.reverse();
            this.transitionState('Playing');
            this.eventsLayer.emit('timeline:reversed', { state: 'Playing' });
        }
    }

    seek(value) {
        if (this.masterTimeline) {
            this.masterTimeline.seek(value);
        }
    }

    progress(value) {
        if (this.masterTimeline) {
            if (value !== undefined) {
                this.masterTimeline.progress(value);
            }
            return this.masterTimeline.progress();
        }
        return 0;
    }

    time(value) {
        if (this.masterTimeline) {
            if (value !== undefined) {
                this.masterTimeline.time(value);
            }
            return this.masterTimeline.time();
        }
        return 0;
    }

    duration() {
        return this.masterTimeline ? this.masterTimeline.duration() : 0;
    }

    invalidate() {
        if (this.masterTimeline) {
            this.masterTimeline.invalidate();
            this.eventsLayer.emit('timeline:invalidated');
        }
    }

    refresh() {
        if (!this.transitionState('Refreshing')) return;

        TimelineLogger.info('Refresh Pipeline: Initiating...');
        if (this.diagnostics) this.diagnostics.trackRefresh();

        // 1. Pause
        this.pause();

        // 2. Kill child timelines and clear registry
        if (this.registry) {
            this.registry.destroyAll();
        }

        if (this.stRegistry) {
            this.stRegistry.destroy();
        }

        // 3. Revert context
        if (this.ctx) {
            this.ctx.revert();
            this.ctx = null;
        }

        // 4. Revert matchMedia query
        if (this.mm) {
            this.mm.revert();
            this.mm = null;
        }

        // 5. Rebuild context and recreate timelines
        this.create();

        // 6. Emit refresh complete
        this.eventsLayer.emit('timeline:refresh', { status: 'Ready' });
        TimelineLogger.success('Refresh Pipeline: Completed successfully.');
    }

    // -------------------------------------------------------------------------
    // METRICS API
    // -------------------------------------------------------------------------

    getPerformance() {
        return this.diagnostics ? this.diagnostics.getMetrics() : null;
    }

    getRegistry() {
        return this.registry;
    }

    getScrollTriggers() {
        return this.stRegistry ? this.stRegistry.getAll() : [];
    }

    getState() {
        return Object.freeze({ ...this.state });
    }

    getTimeline() {
        return this.masterTimeline;
    }

    getLabels() {
        return this.masterTimeline ? Object.freeze(this.masterTimeline.getLabels()) : {};
    }

    getChildren() {
        return this.registry ? this.registry.getAll() : [];
    }

    getCurrentLabel() {
        return this.masterTimeline ? this.masterTimeline.currentLabel() : '';
    }

    getCurrentTime() {
        return this.masterTimeline ? this.masterTimeline.time() : 0;
    }

    getCurrentProgress() {
        return this.masterTimeline ? this.masterTimeline.progress() : 0;
    }

    dump() {
        const tree = this.serialize();
        TimelineLogger.success('Timeline Tree Dump:', JSON.stringify(tree, null, 2));
        return tree;
    }

    serialize() {
        if (!this.masterTimeline) return { error: 'Master timeline not initialized' };

        const labels = this.getLabels();
        const children = this.getChildren().map(([name, tl]) => ({
            name,
            duration: tl.duration(),
            progress: tl.progress(),
            isActive: tl.isActive()
        }));

        return {
            status: this.state.status,
            duration: this.masterTimeline.duration(),
            progress: this.masterTimeline.progress(),
            labels,
            children
        };
    }

    printTree() {
        const data = this.serialize();
        let output = `\n[Master Timeline] Status: ${data.status} | Duration: ${data.duration}s | Progress: ${data.progress}\n`;
        output += `├── Labels:\n`;
        for (const [lbl, val] of Object.entries(data.labels)) {
            output += `│   ├── ${lbl}: ${val}s\n`;
        }
        output += `└── Child Timelines:\n`;
        data.children.forEach((child, idx) => {
            const isLast = idx === data.children.length - 1;
            const branch = isLast ? '    └──' : '    ├──';
            output += `${branch} [${child.name}] Duration: ${child.duration}s | Progress: ${child.progress} | Active: ${child.isActive}\n`;
        });
        console.log(output);
        return output;
    }

    // -------------------------------------------------------------------------
    // INTERNAL STATE MACHINE
    // -------------------------------------------------------------------------

    transitionState(newState) {
        const validTransitions = {
            'Idle': ['Preparing', 'Killed'],
            'Preparing': ['Building', 'Killed'],
            'Building': ['Ready', 'Killed'],
            'Ready': ['Playing', 'Refreshing', 'Destroyed'],
            'Playing': ['Paused', 'Completed', 'Refreshing', 'Destroyed'],
            'Paused': ['Playing', 'Refreshing', 'Destroyed'],
            'Completed': ['Playing', 'Refreshing', 'Destroyed'],
            'Refreshing': ['Building', 'Ready', 'Destroyed'],
            'Destroyed': [],
            'Killed': []
        };

        const current = this.state.status;
        const allowed = validTransitions[current] || [];

        if (allowed.includes(newState)) {
            this.state.status = newState;

            // Map state to Event Bus announcements
            const eventMap = {
                'Ready': 'timeline:ready',
                'Playing': 'timeline:play',
                'Paused': 'timeline:pause',
                'Completed': 'timeline:completed',
                'Refreshing': 'timeline:refresh',
                'Destroyed': 'timeline:destroy'
            };

            if (this.eventsLayer && eventMap[newState]) {
                this.eventsLayer.emit(eventMap[newState], { state: newState });
            }
            return true;
        } else {
            console.warn(`HeroMotionController: Invalid state transition attempted from ${current} to ${newState}`);
            return false;
        }
    }

    // -------------------------------------------------------------------------
    // DESTRUCTION & MEMORY CLEANUP
    // -------------------------------------------------------------------------

    destroy() {
        const rootRef = this.root;
        if (!rootRef) return;

        if (!this.transitionState('Destroyed')) return;

        TimelineLogger.info('Destroy Pipeline: Initiating...');
        if (this.diagnostics) this.diagnostics.trackDestroy();

        // 1. Pause
        this.pause();

        // 2. Kill Master Timeline
        if (this.masterTimeline) {
            this.masterTimeline.pause();
            this.masterTimeline.kill();
            this.masterTimeline = null;
        }

        // 3. Clear Registry
        if (this.registry) {
            this.registry.destroyAll();
            this.registry = null;
        }

        // 3.5 Clear ScrollTrigger Registry
        if (this.stRegistry) {
            this.stRegistry.destroy();
            this.stRegistry = null;
        }

        // 3.6 Clear UI Overlays
        if (this.debugOverlay) {
            this.debugOverlay.disable();
            this.debugOverlay = null;
        }

        // 4. Remove Listeners
        if (this.eventsLayer) {
            this.eventsLayer.clear();
        }

        // 5. Revert Context
        if (this.ctx) {
            this.ctx.revert();
            this.ctx = null;
        }

        // 6. Revert MatchMedia
        if (this.mm) {
            this.mm.revert();
            this.mm = null;
        }

        // 7. Destroy Architectural modules
        if (this.perfLayer) {
            this.perfLayer.destroy();
            this.perfLayer = null;
        }
        if (this.a11yLayer) {
            this.a11yLayer.destroy();
            this.a11yLayer = null;
        }
        if (this.eventsLayer) {
            this.eventsLayer.destroy();
            this.eventsLayer = null;
        }
        if (this.domLayer) {
            this.domLayer.destroy();
            this.domLayer = null;
        }

        // 8. Release references
        this.root = null;
        this.state = null;
        this.builder = null;
        this.observer = null;
        this.diagnostics = null;
        this.themeManager = null;
        this.scrollProgressEngine = null;
        this.deviceDetector = null;
        this.safeAreaManager = null;
        this.budgetManager = null;
        this.sceneRegistry = null;

        // 9. Remove WeakMap
        HeroMotionController.instances.delete(rootRef);

        TimelineLogger.success('Destroy Pipeline: Cleanup successfully validated.');
    }
}

// -------------------------------------------------------------------------
// 7. GLOBAL EXPORT
// -------------------------------------------------------------------------
if (typeof window !== 'undefined') {
    window.MiraMotion = {
        Controller: HeroMotionController,
        Events: MotionEventsDictionary,
        Theme: MotionThemeManager,
        Device: DeviceCapabilityDetector,
        Performance: PerformanceBudgetManager,
        Diagnostics: HeroDiagnosticsEngine,
        Scroll: ScrollProgressEngine,
        Scenes: SceneRegistry,
        Factories: {
            Animation: AnimationFactory,
            Timeline: TimelineFactory,
            Module: ModuleFactory,
            Scene: SceneFactory
        }
    };
}
