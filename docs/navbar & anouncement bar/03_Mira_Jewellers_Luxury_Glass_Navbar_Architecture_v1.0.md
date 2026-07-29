# Mira Jewellers: Luxury Glass Navbar Architecture Blueprint
**Permanent Specification Document v1.0**

This blueprint defines the visual, structural, interactive, and technical specifications for the core navigation system of the Mira Jewellers digital ecosystem. It establishes a premium, highly performant, accessible, and future-proof design framework modeled on leading luxury digital experiences.

---

## 1. Navbar Height Specifications

To balance presence and content real estate, the navbar uses a dynamic height strategy tailored to user viewport context.

| Viewport Category | Device Context | Base Height | Sticky / Scroll-Active Height | Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop** | Viewports ≥ 1024px | `88px` | `64px` | Generous space initially to establish brand luxury; compacts on scroll to maximize item viewing grid. |
| **Tablet** | Viewports 768px – 1023px | `76px` | `60px` | Balanced for medium touch displays while retaining elegant spacing. |
| **Mobile** | Viewports < 768px | `64px` | `56px` | Maximizes viewport efficiency. Adheres to minimum physical thumb navigation metrics. |

---

## 2. Logo Position, Sizing, and Alignment

The logo acts as the primary anchor of trust and brand identity.

```
+---------------------------------------------------------------------------------+
|  [Logo: Left-Aligned/Centered]    [Navigation Items]            [Action Icons]  |
+---------------------------------------------------------------------------------+
```

### Desktop Alignment Strategy
* **Alignment Option:** Centralized Layout (Split Menu) or Left-Aligned Logo with Center Menu. 
  * *Recommended Selection:* **Left-Aligned Logo with Center-Aligned Menu**. This structure matches Cartier and Apple's design systems, keeping interaction pathways highly predictable while drawing the eye from brand mark directly into core collections.
* **Logo Grid Box:** `160px` Width x Max Height matching the inner container bounds.
* **Aspect Ratio:** Rigidly locked vector asset (`svg`).

### Responsive Sizing Scale
* **Desktop (≥ 1024px):** Max width `140px`, height auto-adjusting to preserve proportion.
* **Tablet (768px - 1023px):** Max width `120px`.
* **Mobile (< 768px):** Centered logo placement during mobile viewport context to establish editorial balance. Menu trigger (hamburger) shifts left; search/cart icons shift right. Max width `100px`.

---

## 3. Navigation Menu, Spacing, and Hierarchical Structure

A luxury menu must prioritize curation over volume.

### Information Architecture (Main Categories)
1. **Bridal & Solitaires** (High conversion value, premium segment focus)
2. **Collections** (Heritage lines, Bengal-inspired collections, seasonal releases)
3. **Gold & Fine Jewellery** (Daily wear, heavy gold investment lines)
4. **Gifts & Occasions** (Curated paths by budget, relationship, and milestone)
5. **Our Story** (Heritage, craft, and ethical sourcing storytelling module)

### Spacing & Layout Mechanics
* **Inline Gap:** `32px` (2rem) between text items to allow the typography to breathe.
* **Typography:** `font-family: var(--font-sans); font-size: var(--text-sm); font-weight: var(--font-weight-medium); letter-spacing: 0.1em; text-transform: uppercase;`
* **Interaction Zone:** Hover areas extend vertically to `100%` of the navbar height via invisible interactive paddings to prevent premature hover drop-off.

### Hover & Dropdown Behavior
* **Mega-Menu Trigger:** Soft hover trigger delayed by a `150ms` debounced activation window. This prevents accidental dropdown display when mouse pointer is traveling across the viewport.
* **Visual Presentation:** A full-width, glassmorphic dropdown container that fades and slides up slightly (`8px`) upon activation.
* **Content Grid:** 4-column structured editorial layout featuring sub-category lists and a high-fidelity image block highlighting a featured design or curation service.

---

## 4. Primary CTA Strategy (Book Appointment)

### Strategic Placement
The primary CTA—**Book Appointment**—is placed on the far right of the desktop navigation bar, adjacent to the utility icons.

```
+-------------------------------------------------------------------------------------+
| [Logo]          [Solitaires] [Collections] [Jewellery]          [Icons]  [ CTA ]   |
+-------------------------------------------------------------------------------------+
```

### Rationale & Design Psychology
* **High-Intent Funnel:** High-end jewellery purchases are rarely transactional online. The primary business objective is to bridge digital exploration with physical showroom consultation (or virtual concierge).
* **Focal Point:** Positioned at the terminal end of the navigation reading flow (far right), drawing maximum visual priority.
* **Styling Matrix:** Rendered as an elegant outline button (ghost style) with a subtle gold border (`--color-brand-primary`) that fills with gold background on hover, transitioning using `--transition-all`.

---

## 5. Icons & Utility Actions

Utility icons are strictly controlled to prevent visual noise.

```
+-------------------------------------------------------------------------------+
| UTILITY BAR | Desktop:  [Search]  [Wishlist]  [Account]  [Cart]               |
|             | Mobile:   [Search]  [Cart] (Wishlist/Account inside Drawer)    |
+-------------------------------------------------------------------------------+
```

### Utility Icon Rationale

1. **Search (Lens):** Core utility. Triggers a full-screen, minimal overlay on both mobile and desktop.
2. **Wishlist (Heart):** Critical for luxury items (long decision cycles). Visible on desktop; moved to the slide-out navigation drawer on mobile.
3. **Cart (Bag):** Essential checkout entry. Visible on all viewports, showing a subtle numeric badge for items.
4. **Account (User Profile):** Clienteling access. Hidden on mobile viewports; accessed inside drawer.
5. **Call / WhatsApp (Concierge Icons):** Integrated within the "Book Appointment" flow or floating support actions, rather than cluttering the navigation bar.

---

## 6. Glassmorphism Design Token System

To create the illusion of physical glass floating over high-resolution product imagery:

```css
/* Glassmorphism Specs */
.luxury-navbar {
    background-color: var(--color-glass-light); /* Light mode: rgba(255, 255, 255, 0.7) */
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.03);
}

[data-theme="dark"] .luxury-navbar {
    background-color: var(--color-glass-dark); /* Dark mode: rgba(10, 10, 10, 0.7) */
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.15);
}
```

### Behavior During Scroll
* **Initial Position (Top):** Background transparency is higher (`0.4` opacity) to allow hero images to bleed into the header space.
* **Scrolled State:** Opacity changes dynamically to `0.8` (or custom data value) to maximize contrast against underlying body content.

---

## 7. Sticky and Scroll Behavior

The navbar uses a "smart sticky" behavior (reveal on scroll up) to maximize usability.

```
User Scrolls Down ----> Navbar slides UP out of view (hidden)
User Scrolls Up   ----> Navbar slides DOWN into view (sticky, compressed state)
At Scroll Position = 0 -> Navbar resets to transparent, full height
```

### State Transitions
* **Transition Physics:** Uses `transform: translateY()` via `--transition-transform` configured to `--ease-luxury` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`) over `300ms`.
* **State Compression:** When scroll position exceeds `100px`, the navbar container reduces height (desktop `88px` -> `64px`) and applies a subtle box-shadow `--shadow-sm`.

---

## 8. Responsive Strategy & Drawer Architecture

```
+-----------------------------------------------------------------------+
| MOBILE VIEW                                                           |
| [Hamburger]                    [Centered Logo]          [Search] [Cart]|
+-----------------------------------------------------------------------+
```

### Hamburger Menu Trigger
* Formed of three CSS lines transitioning into an "X" on toggle.
* Touch target size: Minimum `48px` x `48px` invisible boundary wrapper to guarantee quick, error-free taps.

### Drawer UI Specs
* **Direction:** Slides out from the left edge of the viewport.
* **Coverage:** Occupies `100vw` on mobile, and `400px` width on tablet viewports.
* **Design System Integration:** Uses a glassmorphic background layer (`backdrop-filter: blur(24px)`) styled in accordance with light/dark theme preference tokens.
* **Content Stack:** Vertically lists main categories in larger serif font, followed by account/wishlist links, and finishes with a prominent "Book Appointment" CTA button.

---

## 9. Accessibility Specifications (a11y)

Adherence to WCAG 2.1 AA criteria is built into the architecture.

* **Keyboard Navigation:** Users can tab sequentially through Logo -> Main Nav Items -> Action Icons -> Appointment CTA.
* **Focus States:** Active focus elements receive an offset border highlight utilizing the `:focus-visible` parameters defined in `style.css`.
* **Screen Reader Support:**
  * Hamburger button requires `aria-expanded="false"` (toggles to true).
  * Main navigation elements wrapper is declared as `<nav aria-label="Main Navigation">`.
  * Open drawers toggle `aria-hidden="true"` on the underlying page content element (`main`) to restrict screen readers to the drawer active tree.

---

## 10. Animation & Motion Guidelines

Animations must feel natural, organic, and expensive. Avoid bouncy, rapid, or mechanical transitions.

* **Easing Formula:** Core transitions utilize `--ease-luxury` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`).
* **Hover State (Nav Items):** Accent line scales from center (`transform: scaleX(0)`) to full width (`scaleX(1)`) over `250ms`.
* **Dropdown Fade-In:**
  * `duration:` `300ms`
  * `animation:` Opacity shifts `0 -> 1` paired with a subtle coordinate shift from `translateY(-8px)` to `translateY(0)`.

---

## 11. Performance Optimization Specs

* **Hardware Acceleration:** Sticky changes and slide animations utilize CSS `transform` and `opacity` exclusively to trigger GPU-composited layers, bypassing CPU layout paints.
* **Will-Change Property:** The navbar container uses `will-change: transform, opacity;` to preempt rendering optimizations during dynamic scrolls.
* **Scroll Listener:** Scroll transitions are throttled using `requestAnimationFrame` or the `IntersectionObserver` API to maintain constant `60fps` UI paint performance.

---

## 12. Future Integrations & Extensions Roadmap

The DOM architecture of the header container is structured to host future overlay modules without altering grid structures:

```
[Header Container]
   ├── [Main Glass Navbar Wrapper]
   │      ├── Logo
   │      ├── Navigation Link Array
   │      └── Icon / Call-To-Action Array
   └── [Dynamic Overlay Slots]
          ├── Search Overlay Panel
          ├── Wishlist Dropdown Overlay
          ├── Mini-Cart Drawer Overlay
          └── Theme / Language Switcher Widget
```

* **React Transition:** Elements are classified using standard utility selectors, allowing each node to easily transition into isolated React functional components when moving to an enterprise framework.
