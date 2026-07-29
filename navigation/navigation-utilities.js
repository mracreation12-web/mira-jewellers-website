/**
 * MIRA JEWELLERS — NAVIGATION UTILITIES LAYER
 * Decoupled, helper functions.
 */

export const Utils = {
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    select(selector, context = document) {
        return context.querySelector(selector);
    },

    selectAll(selector, context = document) {
        return context.querySelectorAll(selector);
    },

    isMinViewport(width) {
        return window.innerWidth >= width;
    },

    createElement(tag, attributes = {}, styles = {}) {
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
        Object.entries(styles).forEach(([key, value]) => {
            el.style[key] = value;
        });
        return el;
    }
};
