# MIRA JEWELLERS — HERO SECTION CSS BLUEPRINT
**Phase 05: Enterprise CSS Architecture**

---

## 1. CSS Architecture Philosophy
*Separation of concerns, Token consumption, and Modularity.*

- **Organisation:** The Hero CSS is treated as a standalone module. It strictly manages its own layout geometry but *consumes* aesthetic values (colors, fonts, spacings) exclusively from the Global Design System tokens (CSS Custom Properties). 
- **Scalability:** Hardcoded pixel values are forbidden for typography, spacing, and colors. The architecture relies on fluid functions (`clamp`, `calc`) and semantic variables to ensure the component inherits global theme updates automatically without CSS rewrites.
- **Independence:** The CSS is encapsulated via a strict BEM naming convention, ensuring zero side-effects to or from other page elements.

---

## 2. Layout Blueprint
- **Container Strategy:** The outermost wrapper uses margin-auto centering and references a `--container-max-width` token (1440px).
- **Grid Strategy:** The primary layout engine is CSS Grid. The desktop architecture establishes a 12-column track to map the 5/7 asymmetric layout.
- **Flex Strategy:** Internal component alignment (stacking the Headline, Subheading, and CTAs) relies on CSS Flexbox (`flex-direction: column`) utilizing the `gap` property for strict mathematical spacing.
- **Alignment:** Content aligns strictly to the block-start (top) or center, depending on the variant modifier.
- **Overflow Strategy:** The media wrapper implements `overflow: hidden` to safely contain scaled background images/videos during animations. The root section uses `overflow-x: hidden` to prevent layout breaking.
- **Safe Areas:** Explicit mapping of `padding-inline` and `padding-block` to browser `env(safe-area-inset-*)` functions.

---

## 3. Responsive Blueprint
*Mobile-first philosophy scaling upwards.*

- **Mobile (320px - 767px):** CSS Grid collapses. Layout shifts to a vertical Flexbox stack. Media takes the upper half (`height: 50svh`); Content takes the lower half on a solid background.
- **Tablet (768px - 1024px):** Re-introduces CSS Grid (8 columns). Layout shifts to a tighter horizontal split.
- **Laptop/Desktop (1024px - 1440px):** Full 12-column asymmetric Grid. Absolute positioning maps the Overlay/Gradient safely over the Media layer.
- **Ultra Wide (1440px+):** The grid freezes at 1440px. The background layers break out to `100vw`.

---

## 4. Spacing Blueprint
*Luxury relies heavily on geometric silence.*

- **Vertical & Horizontal Rhythm:** Inherited from the Design System base-8 scale (e.g., `--space-8`, `--space-16`).
- **Section Padding:** Massive top/bottom clearance using fluid `clamp()` (e.g., scaling from `64px` on mobile to `128px` on desktop).
- **Content Gap:** Typography elements space themselves using the flex `gap` property. Margins (`margin-bottom`) are strictly banned internally to prevent collapsing margin bugs.
- **CTA Gap:** A horizontal flex gap ensures the Primary and Secondary CTAs have precise touch-target separation.

---

## 5. Typography Blueprint
- **Headline Scale:** Controlled by fluid typography `clamp(MIN, Vw, MAX)` mapped to `--font-size-hero-display`.
- **Subheading Scale:** Mapped to `--font-size-body-lg`.
- **Reading Width:** CSS `max-width` applied in `ch` units (e.g., `max-width: 18ch` for H1, `60ch` for Subheading) to enforce beautiful text wrapping regardless of viewport size.
- **Line Height:** Tight `1.1` or `1.2` for the Headline, relaxed `1.6` for the Subheading to promote readability.
- **Letter Spacing (Tracking):** Tightly tracked (e.g., `-0.02em`) for the massive Serif headline; loosely tracked (e.g., `0.04em`) for uppercase CTA labels.

---

## 6. Color & Theme Blueprint
- **Hero Background:** Inherits `--color-surface-luxury-dark`.
- **Overlay & Gradient:** CSS `linear-gradient` utilizing alpha-channel variables (e.g., `rgba(var(--color-black-rgb), 0.4)`).
- **Text & CTAs:** Maps to `--color-text-primary` and `--color-brand-gold`.
- **Dark/Light Theme:** The CSS is architected to flip colors automatically if a `.theme-light` or `.theme-dark` class is applied to the root, inheriting inverse token values seamlessly.

---

## 7. Layer Blueprint
*Strict z-index variable ownership to prevent overlapping wars.*

- **Layer 1:** Background `(--z-index-hero-bg: 0)`
- **Layer 2:** Media `<figure>` `(--z-index-hero-media: 10)`
- **Layer 3:** Gradient Scrim `(--z-index-hero-overlay: 20)`
- **Layer 4:** Background Decorations `(--z-index-hero-deco: 30)`
- **Layer 5:** Content Wrapper `(--z-index-hero-content: 40)`
- **Layer 6:** CTA Group `(--z-index-hero-interactive: 50)`
- **Layer 7:** Future Campaign Badge `(--z-index-hero-badge: 60)`

---

## 8. Component Styling Ownership
- **Who owns layout?** The Parent (Grid Container) explicitly owns width, column spanning, and alignment.
- **Who owns spacing?** The Flex Wrappers own internal spacing via `gap`. Individual elements NEVER define their own outer margins.
- **Who owns typography?** The individual text nodes (H1, P, A) own font-family, size, and line-height.
- **Who owns animation?** A dedicated interaction class/module owns all `@keyframes` and transitions.

---

## 9. State Blueprint
- **Default:** The baseline visual state.
- **Hover/Focus:** CTAs utilize CSS `transform: scale()` or color shifts.
- **Active:** Tactile compression (`transform: scale(0.98)`) on button click.
- **Loading:** Elements mapped to `.is-loading` utilize a subtle CSS background shimmer animation.
- **Theme Variants:** Driven by `data-theme` selectors that remap the root CSS custom properties for the component scope.

---

## 10. Animation Hook Blueprint
*CSS structured to accept JS interaction triggers smoothly.*

- **Animation-ready Classes:** Elements are hidden initially (`opacity: 0`, `transform: translateY(20px)`).
- **Trigger Points:** When the JS IntersectionObserver fires, it appends a `.is-visible` class to the parent.
- **Cascade:** The CSS handles the staggered reveal using `transition-delay` mapped to nth-child or explicit block delays.
- **GSAP Compatibility:** CSS properties are completely isolated to allow a future GSAP timeline to hijack `transform` values without fighting CSS `!important` flags.

---

## 11. Performance Blueprint
- **GPU Friendly:** Animations are strictly limited to `opacity` and `transform` to ensure hardware acceleration and zero repaints.
- **CLS Prevention:** The Media Wrapper utilizes the `aspect-ratio` property to reserve physical paint space before the image downloads.
- **Will-Change:** Strategically applied only during active animation sequences and removed afterwards to conserve browser memory.

---

## 12. Accessibility CSS Blueprint
- **Focus Ring Strategy:** Global `.js-focus-visible` or native `:focus-visible` forces a high-contrast `outline` (2px solid Gold, 4px offset) for keyboard users, while hiding it for mouse clickers.
- **Reduced Motion:** 
  ```css
  @media (prefers-reduced-motion: reduce) {
      /* Overrides all animation/transition durations to 0.01ms */
  }
  ```
- **Touch Targets:** Padding ensures CTAs explicitly compute to at least `44px` by `44px`.

---

## 13. Future Scalability
*Variant support driven by elegant CSS modifier classes.*

- **Full Width Hero:** Appending `.site-hero--full-bleed` disables the 12-column grid max-width constraint, forcing the Media Wrapper to `width: 100vw`.
- **Editorial Hero:** Appending `.site-hero--editorial` shifts text alignment to `center` and disables the asymmetric grid layout.
- **Festival / Campaign:** Appending `.site-hero--festival` locally overrides `--color-brand-primary` to a festive hue, instantly reskinning the entire Hero.

---

## 14. CSS Naming Strategy
*Strict BEM (Block Element Modifier) methodology.*

- **Block:** `.site-hero`
- **Element:** `.site-hero__headline`, `.site-hero__media-wrapper`
- **Modifier:** `.site-hero--full-bleed`, `.site-hero__cta--secondary`
- **State:** `.is-loading`, `.is-visible`
- **Utility:** Banned internally within the component to maintain CSS purity (e.g., no Tailwind-style `mt-4` classes injected into the semantic HTML).

---

## 15. Validation Checklist
Before CSS implementation begins, verify:
- [x] Layout approved
- [x] Responsive approved
- [x] Typography approved
- [x] Spacing approved
- [x] Layering approved
- [x] Accessibility approved
- [x] Performance approved
- [x] Animation ready
- [x] Future scalable

==========================================================

## FINAL STATUS

> [!TIP]
> **APPROVED**
>
> **Reasoning:**
> The CSS Blueprint establishes a robust, token-driven, and highly decoupled styling architecture. By enforcing a rigid separation of concerns—where parents dictate layout and children dictate aesthetics—the CSS ensures that the Hero remains infinitely scalable. The strict adherence to BEM naming, GPU-friendly animation layers, and accessibility rules (focus rings, reduced motion) guarantees that the final implementation will be highly performant and enterprise-ready. The Hero is fully cleared for CSS Implementation.
