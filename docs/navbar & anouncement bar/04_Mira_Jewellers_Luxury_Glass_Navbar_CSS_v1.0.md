# Implementation Plan - Mira Jewellers Luxury Glass Navbar CSS Refinement

This implementation plan outlines the surgical, production-ready improvements to the Mira Jewellers Luxury Glass Navbar CSS. It strictly preserves the existing HTML structure, design system tokens, color palettes, and responsive breakpoints, focusing solely on high-end CSS architecture, accessibility compliance, visual rhythm, performance optimizations, and future scalability.

## Proposed Changes

### 1. Responsive Navbar Height Realization
* **Observation:** The current CSS defines a static height of `88px` for the navbar and `64px` for the scrolled state across all viewports, ignoring the device-specific height specifications.
* **Refinement:** Implement media queries to match the blueprint heights:
  * **Desktop (≥ 1024px):** Base `88px` / Scrolled `64px`
  * **Tablet (768px - 1023px):** Base `76px` / Scrolled `60px`
  * **Mobile (< 768px):** Base `64px` / Scrolled `56px`

### 2. Mobile Logo Centering & Responsive Sizing
* **Observation:** The brand logo renders at a static `160px` width on all screen sizes, and is not centered on mobile viewports. Due to differing element widths (hamburger trigger: 48px vs actions: 88px), standard flexbox layout pushes the logo off-center on mobile.
* **Refinement:** 
  * Apply absolute centering (`left: 50%; transform: translate(-50%, -50%);`) to `.logo-container` on mobile viewports (< 768px).
  * Scale the SVG logo width responsively: Desktop max-width `140px`, Tablet max-width `120px`, Mobile max-width `100px`.
  * Set `flex-shrink: 0;` on layout anchors (`.logo-container`, `.brand-logo`, `.menu-trigger`, and `.nav-actions`) to prevent squeezing on narrow screens.

### 3. Mobile Drawer Panel Layout Optimization
* **Observation:** The current drawer scrolls the entire panel including the "Book Appointment" footer CTA. On smaller mobile devices, this buries the main conversion goal.
* **Refinement:** 
  * Keep the drawer header and footer static at the top and bottom of the viewport.
  * Delegate scroll capability solely to the middle navigation menu block (`.navigation-mobile { flex: 1; overflow-y: auto; }`) and set `.drawer-content { overflow: hidden; }`.
  * Apply `padding-top` and `padding-bottom` with `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` to prevent content clips on modern notch/bezel devices.

### 4. Accessibility (a11y) & Focus states
* **Observation 1:** Closed drawer panel content is offscreen but remains tabbing-accessible to keyboard users, violating WCAG compliance.
* **Refinement 1:** Add `visibility: hidden;` to `.mobile-drawer` and transition it alongside `transform`. Switch to `visibility: visible;` in the `.mobile-drawer.active` state.
* **Observation 2:** Desktop text navigation links (`.nav-link`) only trigger their underline animation on hover, leaving keyboard focused states visually unindicated.
* **Refinement 2:** Extend underline transformation to `:focus-visible` state.

### 5. Hardware Acceleration & Scroll Performance
* **Observation:** The dynamic height and translateY adjustments can trigger layout repaints during scrolls.
* **Refinement:** 
  * Use 3D accelerated transforms (`transform: translate3d(0, 0, 0)`) and trigger compositing layers (`backface-visibility: hidden; perspective: 1000px;`) on `.site-header.luxury-navbar`.
  * Use `translate3d(0, -100%, 0)` instead of `translateY(-100%)` for hiding the header on scroll-down.
  * Restructure hover transition values on `.action-btn` to use 3D compositing.

### 6. Future Compatibility Overlays & Mega Menu
* **Observation:** Dynamic placeholders for mega menus and search overlays are present in HTML but lack underlying structural animation rules.
* **Refinement:** Establish lightweight CSS transition and layout rules for `.mega-menu-placeholder` (fade & translate slide-up) and `.search-overlay-placeholder` to allow plug-and-play functionality.

---

## Verification Plan

### Automated CSS Verification
- Validate the updated stylesheet syntax using local parser checks.
- Verify transition performance metrics.

### Manual Verification
1. Verify navbar resizing heights during responsive window resizing.
2. Verify absolute centering of logo on mobile viewports (< 768px) and correct scaling.
3. Open mobile drawer and verify menu scrolls independently while "Book Appointment" remains pinned at the bottom.
4. Verify keyboard tab-navigation does not leak into the closed mobile drawer.
5. Verify keyboard focus on `.nav-link` triggers the underline animation.
