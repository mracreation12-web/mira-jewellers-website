# MIRA JEWELLERS — HERO SECTION JAVASCRIPT BLUEPRINT
**Phase 06: Enterprise Interaction Architecture**

---

## 1. JavaScript Architecture Philosophy
*Separation of concerns: JS handles logic; CSS handles paint.*

- **Decoupled Logic:** JavaScript is strictly forbidden from applying inline CSS properties (e.g., `element.style.color = "red"`). Instead, JavaScript evaluates logic and mutates HTML `data-*` attributes or BEM modifier classes (e.g., `element.classList.add('is-visible')`).
- **Modularity:** The Hero interaction logic is encapsulated within a singular `HeroController` class or module. It initializes its own event listeners, manages its own garbage collection, and exposes public methods for global lifecycle hooks.
- **Maintainability:** By keeping all visual rules in CSS and all state logic in JavaScript, future developers can completely redesign the Hero's animation timing without touching a single line of JavaScript.

---

## 2. Interaction Blueprint
*Mapping user input to architectural response.*

- **Primary/Secondary CTA Hover:** JS parses global interaction analytics; CSS handles the visual scale/glow.
- **Primary CTA Click:** JS validates the event, fires the `hero_cta_click` analytics event, and permits the default browser navigation.
- **Scroll Indicator Click:** JS intercepts the click, prevents default, and fires a smooth scroll function targeting the adjacent `#main-content` section.
- **Mouse Movement (Optional Parallax):** JS calculates relative cursor X/Y coordinates and updates CSS variables (`--mouse-x`, `--mouse-y`) on the root container, allowing CSS `calc()` to handle the actual visual parallax.
- **Focus Events:** JS listens for `focusin` on CTAs to ensure any paused background video remains paused or shifts contrast for readability.
- **Keyboard/Touch Interaction:** Handled natively by the browser. JS ensures `touchstart` events do not trigger double-fires on CTAs.

---

## 3. State Management Blueprint
*Centralized DOM state driven by data attributes.*

- **Initial:** DOM parsed.
- **Loading:** `data-state="loading"`. Awaits the high-priority Hero image `onload` event.
- **Ready:** `data-state="ready"`. Assets downloaded, awaiting viewport intersection.
- **Visible:** `data-state="visible"`. Triggers the CSS animation cascade.
- **Hidden:** `data-state="hidden"`. Applied if the Hero scrolls completely out of view (triggers garbage collection or pauses video).
- **Reduced Motion:** Detected via `window.matchMedia('(prefers-reduced-motion: reduce)')`. Immediately bypasses all `loading` delays and forces the `visible` state instantly.
- **Theme/Campaign Mode:** `data-theme="dark"` or `data-campaign="bridal"`. Initialized by the CMS HTML payload, read by JS to configure any specialized observer thresholds.

---

## 4. Animation Lifecycle
*The chronological flow of the Hero reveal.*

1. **Page Load:** `HeroController` initializes. Binds observers.
2. **Asset Verification:** JS checks if `HTMLImageElement.complete` is true. If false, binds `onload`.
3. **Hero Reveal:** Once assets load and the Intersection Observer triggers, JS applies `.is-visible` to the root container.
4. **CSS Hand-off:** CSS executes the staggered sequence (Text Reveal -> Image Reveal -> CTA Reveal).
5. **Scroll Behaviour:** As the user scrolls, JS calculates scroll depth to trigger parallax shifts.
6. **Exit Behaviour:** Once the Hero is 0% intersecting, JS pauses any `<video>` tags and clears active scroll listeners to free up CPU.

---

## 5. Scroll Behaviour Blueprint
*Performance-first scrolling.*

- **Intersection Observer Strategy:** 
  - *Trigger Observer:* `threshold: 0.1` (Fires reveal when 10% visible).
  - *Exit Observer:* `threshold: 0.0` (Fires cleanup when 0% visible).
- **Parallax Trigger:** Uses `requestAnimationFrame` (rAF) strictly. A global `window.scrollY` variable is updated via a passive scroll listener, but DOM mutations ONLY happen during the rAF cycle.
- **Scroll Indicator Behaviour:** Fades out linearly via CSS opacity linked to scroll depth via JS.

---

## 6. Accessibility Behaviour
*JavaScript as a tool for inclusion.*

- **Reduced Motion Behaviour:** JS explicitly listens to the `prefers-reduced-motion` media query. If true, it strips out all parallax observers and enforces an immediate DOM state transition.
- **Keyboard Navigation:** JS ensures no `tabindex` traps exist. Natural DOM flow is preserved.
- **Focus Management:** If the Hero includes a dynamic campaign modal, JS traps focus inside the modal until closed, returning focus to the trigger button.
- **Screen Reader Behaviour:** JS avoids mutating `aria-hidden` mid-animation to prevent confusing screen readers. Static ARIA labels remain untouched.

---

## 7. Performance Blueprint
*Protecting the main thread.*

- **Event Throttling / Debouncing:** Resize events are debounced (e.g., 200ms) before recalculating any Hero geometry.
- **GPU Acceleration Strategy:** JS mutates CSS Custom Properties (`--scroll-y`) rather than directly mutating `element.style.transform`, allowing the CSS compositor to optimize the paint.
- **Idle Task Handling:** Analytics binding and non-critical event listeners are deferred using `requestIdleCallback` (or `setTimeout` fallback).
- **Lazy Initialization:** Parallax logic is ONLY instantiated if the user's viewport is larger than tablet breakpoints and reduced-motion is false.

---

## 8. Future Scalability
*Architecting for the unknown.*

- **Video Hero / Interactive Hero:** The `HeroController` looks for `data-media-type="video"`. If found, it dynamically injects the `VideoController` module. The core architecture remains identical.
- **API / CMS Integration:** All mutable text nodes are wrapped in span tags with specific `data-cms-id`. Future JS can fetch a JSON payload and dynamically hydrate these nodes without knowing the layout.
- **Festival / Campaign Hero:** JS simply reads the root `data-campaign` attribute to determine which analytics tagging suite to fire.

---

## 9. Error Handling Blueprint
*Graceful degradation protocols.*

- **Missing Image / Slow Loading:** If the image `onload` fails or takes longer than 3000ms, a `setTimeout` forcefully applies `data-state="visible"` to ensure the typography is never permanently blocked.
- **JavaScript Disabled:** A `<noscript>` tag in the `<head>` applies fallback CSS to force the Hero into a statically visible state immediately.
- **Animation Failure:** CSS animations have a defined end-state. If JS fails to sequence them, the CSS gracefully falls back to opacity 1.
- **Broken Links:** JS catches CTA clicks, verifies the `href`, and if invalid, prevents routing and logs to the analytics error bucket.

---

## 10. Module Responsibility Matrix

| Module | Purpose | Trigger | Output | Reusable? |
| :--- | :--- | :--- | :--- | :--- |
| **HeroController** | Master orchestrator. | DOMContentLoaded | Class instantiation | No |
| **HeroObserver** | Intersection tracking. | Visibility changes | State mutation | Yes |
| **HeroAnalytics** | Event tagging. | User interaction | Datalayer push | Yes |
| **HeroParallax** | Scroll physics. | `requestAnimationFrame` | CSS Var update | Yes |
| **HeroVideo** | Media playback. | Intersection (Visible) | Play/Pause commands | Yes |

---

## 11. Testing Blueprint
*Pre-flight QA planning.*

- **Interaction Testing:** Jest/Cypress tests simulating CTA hover/click states.
- **Performance Testing:** Chrome DevTools profiling to ensure the parallax `requestAnimationFrame` loop executes in < 16ms (60fps).
- **Accessibility Testing:** Automated axe-core runs ensuring focus rings trigger correctly and contrast ratios pass.
- **Responsive Testing:** Playwright suites resizing the viewport to ensure ResizeObserver correctly debounces logic.

---

## 12. Validation Checklist
Before JavaScript implementation begins, verify:

- [x] Interaction complete
- [x] Accessibility complete
- [x] Performance approved
- [x] Animation approved
- [x] Responsive approved
- [x] Error handling approved
- [x] Future scalable

==========================================================

## FINAL STATUS

> [!TIP]
> **APPROVED**
>
> **Reasoning:**
> The JavaScript Blueprint establishes an enterprise-grade, performance-obsessed architecture. By strictly decoupling logic from layout, relying on `IntersectionObserver` and `requestAnimationFrame` for main-thread safety, and enforcing graceful degradation for error states and accessibility preferences, the interaction layer is completely bulletproof. The module matrix guarantees scalability for future Video or Interactive Hero variants. The Hero is fully cleared for JavaScript Implementation.
