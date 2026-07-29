# MIRA JEWELLERS — HERO SECTION FRONTEND ARCHITECTURE
**Phase 02: Enterprise Architecture Review**

---

## 1. Hero Component Tree
*A scalable, reusable structural hierarchy designed for modular frontend frameworks (e.g., React, Vue, or Vanilla BEM).*

```text
Hero Section (Root Component)
 ├── Hero Background Layer
 ├── Hero Container
 │    ├── Hero Media Wrapper
 │    │    ├── Hero Media (Image / Video / WebGL Canvas)
 │    │    └── Hero Overlay (Gradient Scrim)
 │    └── Hero Content Wrapper
 │         ├── Future Campaign Slot
 │         ├── Headline (H1)
 │         ├── Subheading (P)
 │         ├── CTA Group
 │         │    ├── Primary CTA (Link / Button)
 │         │    └── Secondary CTA (Link / Button)
 │         └── Trust Bar
 │              ├── Trust Icon
 │              └── Trust Label
 ├── Hero Decorative Layer (Floating brand marks, noise)
 ├── Accessibility Announcer (Screen Reader Only)
 └── Hero Scroll Indicator
```
---

## 2. DOM Architecture
*Strict semantic HTML structure without implementation code.*

- **Section:** The semantic `<section>` element housing the entire component, uniquely identified and labeled via `aria-labelledby`.
- **Container:** A bounding `<div>` responsible strictly for horizontal max-width and margin auto-centering.
- **Media Wrapper:** A semantic `<figure>` or structurally contained `<div>` that manages the `aspect-ratio` and `overflow: hidden` to prevent layout shifts.
- **Content Wrapper:** An `<article>` or `<div>` acting as a flex-container to vertically stack typography and CTAs.
- **Overlay Wrapper:** Absolute positioned `<div>` injected solely for visual contrast mitigation.
- **Background Layer:** Absolute positioned `<div>` placed at `z-index: -1`.
- **Accessibility Layer:** A structurally hidden `<div>` featuring `sr-only` classes to provide context to screen readers before they hit the visual DOM tree.

---

## 3. Layout Architecture
- **Container Strategy:** Fluid width up to a hard cap. Uses `--container-max` (1440px).
- **Grid Strategy:** Core layout operates on a 12-column CSS Grid (`grid-template-columns: repeat(12, 1fr)`).
- **Flex Strategy:** Internal component stacking (e.g., inside the Content Wrapper) utilizes CSS Flexbox `display: flex; flex-direction: column; gap: var(--space-x);`.
- **Max Width:** 1440px strictly enforced.
- **Content Width:** Maps to 5 grid columns (~40%).
- **Media Width:** Maps to 7 grid columns (~60%).
- **Overflow Behaviour:** `overflow-x: hidden` at the Section level to prevent horizontal scrolling during entrance animations.
- **Safe Areas:** Regulated exclusively via CSS custom properties (`padding-inline`, `padding-block`) to respect `env(safe-area-inset-*)`.
- **Viewport Behaviour:** `min-height: 85vh` defaulting to `100svh` on mobile.

---

## 4. Responsive Architecture
*How the layout gracefully degrades and transforms:*
- **Desktop (1024px+):** 12-column grid. Asymmetric split (5 text / 7 media).
- **Laptop (1024px-1366px):** Proportions scale fluidly, grid remains intact.
- **Tablet (768px-1024px):** 8-column grid. Layout may shift to a tighter horizontal split or introduce a vertical overlap where the Content Wrapper sits partially over the Media.
- **Mobile (320px-767px):** 4-column grid. Horizontal split is destroyed. Transforms into a strict vertical stack (`flex-direction: column`). Media Wrapper takes the top ~50%, Content Wrapper takes the bottom ~50%.
- **Ultra Wide (1440px+):** Container locks at 1440px. Background Layer bleeds to 100vw to fill infinite space.

---

## 5. Typography Architecture
- **Hierarchy:** Strictly governed by design system tokens (`--text-display-lg`, `--text-body-md`).
- **Heading Levels:** Exactly one semantic `H1` node allowed within the component tree.
- **Reading Width (Line Length):** `max-width: 18ch` applied to the Headline to force aesthetic wrapping. `max-width: 60ch` applied to the Subheading.
- **Typography Scaling:** Powered entirely by `clamp()` functions (e.g., `clamp(2.5rem, 5vw, 4.5rem)`), removing the need for aggressive media query overrides.

---

## 6. Component Responsibility
- **Hero Media Wrapper:** 
  - *Responsibility:* Reserves visual space (preventing CLS) and houses the asset.
  - *Replaceable:* High. Can swap an `<img>` for a `<video>` or `<canvas>` without breaking the parent grid.
- **Content Wrapper:**
  - *Responsibility:* Establishes reading rhythm and vertical spacing via CSS `gap`.
  - *Dependencies:* Relies on the Container for grid placement.
- **CTA Group:**
  - *Responsibility:* Manages action hierarchy and touch target compliance.
  - *Reusable:* Yes. Can be extracted and used in other marketing banners.

---

## 7. Animation Architecture
- **Animation Ownership:** A dedicated `AnimationController` class or CSS keyframe module scoped explicitly to `.site-hero`.
- **Animation Trigger:** Triggered via `IntersectionObserver` when the Hero enters 10% into the viewport, applying a `data-state="loaded"` attribute.
- **Animation Order:** 
  1. Background (Fade In)
  2. Media (Scale Down 1.05 -> 1.0 + Fade)
  3. Headline (Translate Y + Fade)
  4. Subheading / CTA (Fade)
- **Reduced Motion Strategy:** Wrapped in `@media (prefers-reduced-motion: reduce)`. Overrides all `transition-duration` and `animation-duration` to `0.01ms`.

---

## 8. Performance Architecture
- **Critical Rendering Path:** Base layout CSS (Grid, heights) injected inline or bundled in the critical path CSS chunk.
- **Priority Assets:** Desktop/Mobile images fetched via `<link rel="preload" as="image" fetchpriority="high">`.
- **Deferred Assets:** Background textures and non-critical trust badge SVGs deferred.
- **Lazy Assets:** Strictly forbidden in the Hero. `loading="lazy"` must NEVER be applied to Hero media.
- **LCP Protection:** The Media Wrapper has a hardcoded CSS `aspect-ratio` to reserve space instantly.
- **INP Protection:** All animations utilize `transform` and `opacity` exclusively to offload work to the GPU compositor thread.

---

## 9. Accessibility Architecture
- **Landmarks:** Screen readers identify the section via `<section role="region" aria-labelledby="hero-title">`.
- **Semantic Hierarchy:** `H1` -> `P` -> `A`.
- **Keyboard Flow:** Sequential DOM order guarantees Tab targets hit Primary CTA before Secondary CTA.
- **Focus Order:** Highly visible `:focus-visible` rings utilizing the brand primary color with a `2px` offset.
- **ARIA Requirements:** Background layers and decorative SVGs hardcoded with `aria-hidden="true"`.

---

## 10. SEO Architecture
- **H1 Ownership:** The Hero component strictly owns the page's singular `H1`.
- **Supporting Heading Structure:** Prevent the Subheading from using an `H2` tag to avoid destroying the document outline; it must be a semantic `<p>` styled to look like a subheading.
- **Image Alt Ownership:** Passed as a required prop/parameter to the Media Component.
- **Structured Data Readiness:** Root component configured to accept `itemscope` injections for CMS-driven Schema.org JSON-LD.

---

## 11. CMS Architecture
*Schema mapping for future Headless CMS integration:*
- `hero_headline` (Text)
- `hero_subheading` (Text/Rich Text)
- `hero_media_desktop` (Asset URL)
- `hero_media_mobile` (Asset URL)
- `cta_primary` (Object: Label, URL)
- `cta_secondary` (Object: Label, URL)
- `campaign_mode` (Enum: `default`, `festival`, `bridal`)
- *Implementation:* All DOM nodes map 1:1 with these exact schema keys.

---

## 12. State Architecture
- **Default (Pre-load):** `data-state="loading"`. Media wrapper shows a skeleton/solid brand color.
- **Loaded:** `data-state="loaded"`. Triggers CSS animation cascades.
- **Hover/Focus/Active:** Isolated to CTA components via standard pseudo-classes.
- **Theme Variant:** `data-theme="dark"` dynamically shifts CSS Custom Properties to invert typography colors if the CMS uploads a dark image.

---

## 13. Future Scalability
*How the architecture survives pivots without structural HTML changes:*
- **Video Hero:** The CMS swaps the asset type. The Media Wrapper intelligently renders a `<video autoplay muted>` instead of an `<img>`.
- **Full Width Hero:** Adding `.site-hero--full-bleed` removes the grid column restrictions, forcing the Media Wrapper to `width: 100vw` and injecting a heavy gradient on the Overlay layer.
- **Campaign Hero:** The pre-planned `Future Campaign Slot` activates, pushing the Headline down natively via CSS Flex/Grid gaps.

---

## 14. Folder Architecture
*Recommended Enterprise Front-End Structure:*
```text
/src
  /components
    /Hero
      ├── Hero.html (or Hero.jsx/.vue)
      ├── Hero.css (or _hero.scss / Hero.module.css)
      ├── Hero.js (Intersection observers, logic)
      ├── HeroMedia.html (Sub-component)
      ├── HeroContent.html (Sub-component)
      └── README.md (Documentation & Props)
  /assets
    /hero
      ├── hero-desktop.webp
      └── hero-mobile.webp
```

---

## 15. Architecture Risks
- **Technical Risk:** JavaScript failures preventing the "Loaded" state from firing.
  - *Mitigation:* Apply a `<noscript>` fallback or CSS `animation-delay` fail-safe that forcefully removes the loading state after 3s.
- **Responsive Risk:** `100svh` causing issues on legacy iOS Safari.
  - *Mitigation:* Provide a standard `100vh` fallback preceding the `100svh` declaration.
- **Future CMS Risk:** Content editors typing 400 words into the Headline, breaking the layout.
  - *Mitigation:* Hardcoded `text-overflow: ellipsis`, `display: -webkit-box`, and strict `max-width` CSS constraints to prevent DOM blowout.
- **Performance Risk:** CMS uploads a 10MB TIFF image.
  - *Mitigation:* Build pipeline or CDN must enforce WebP/AVIF auto-conversion.

==========================================================

## 16. Architecture Review Checklist
Before development begins, verify:
- [x] Component Tree Approved
- [x] DOM Architecture Approved
- [x] Responsive Approved
- [x] Performance Approved
- [x] Accessibility Approved
- [x] SEO Approved
- [x] CMS Approved
- [x] Scalability Approved
- [x] Animation Approved

==========================================================

## FINAL DECISION

**APPROVED**

**Reasoning:**
The architecture provides a robust, decoupled, and highly scalable enterprise foundation. By strictly enforcing separation of concerns (Media Wrapper vs Content Wrapper), prioritizing CSS Grid for macro-layouts and Flexbox for micro-layouts, and embedding SEO/CMS rules directly into the DOM strategy, the Hero Section is fully immunized against future requirements (Video, Campaigns, Dark Themes). The frontend architecture is 100% production-ready for implementation.
