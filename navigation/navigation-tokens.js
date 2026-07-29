/**
 * MIRA JEWELLERS — NAVIGATION TOKENS
 * Exposes motion tokens and preset values tailored for the Navigation System.
 */

export function getNavMotionTokens(isDesktop) {
    return Object.freeze({
        Duration: {
            INSTANT: 0.12,
            FAST: 0.18,
            NORMAL: 0.42,
            SLOW: 0.8,
            CINEMATIC: 1.6
        },
        Delay: {
            NONE: 0,
            SHORT: 0.08,
            NORMAL: 0.2,
            LONG: 0.6
        },
        Ease: {
            LUXURY: 'power2.out',
            LUXURY_OUT: 'expo.out',
            LUXURY_INOUT: 'power3.inOut',
            LINEAR: 'none'
        },
        Distance: {
            SLIDE_UP: isDesktop ? -8 : -4,
            SLIDE_DOWN: isDesktop ? 8 : 4,
            SLIDE_DRAWER: isDesktop ? -100 : -100 // percentage-based translation
        },
        Opacity: {
            HIDDEN: 0,
            VISIBLE: 1,
            SEMI: 0.5,
            GLASS_TRANSPARENT: 0.4,
            GLASS_SOLID: 0.8
        },
        Blur: {
            HEAVY: '24px',
            MEDIUM: '16px',
            LIGHT: '8px',
            NONE: '0px'
        }
    });
}
