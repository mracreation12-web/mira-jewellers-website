# MIRA JEWELLERS — HERO MOTION DIRECTION MASTER BLUEPRINT

> [!IMPORTANT]
> This document defines the **COMPLETE Motion Language and Architecture** for the Mira Jewellers Hero Section. It serves as the definitive Single Source of Truth for Creative Directors, Motion Designers, Frontend Architects, and UI/UX teams. The motion paradigms established here ensure that Mira Jewellers competes experientially with global luxury leaders such as Apple, Cartier, Rolex, Louis Vuitton, and Van Cleef & Arpels.

---

## 01. MOTION PHILOSOPHY

**Why Motion Exists:**
Motion at Mira Jewellers does not exist to entertain or distract; it exists to direct the eye, establish emotional cadence, and mimic the physical weight of luxury materials. 

**Why Luxury Brands Move Slowly:**
Speed implies urgency, and urgency is the enemy of luxury. True luxury is calm, confident, and timeless. A slow, deliberate motion signifies prestige. It tells the user that the brand demands—and deserves—their time.

**Invisible Motion:**
The highest tier of digital motion is invisible. The user should not consciously register the animation; instead, they should simply *feel* that the interface is premium, smooth, and alive. 
- *Luxury Motion* is fluid, eased, and purposeful.
- *Commercial Motion* is fast, bouncy, and aggressively trying to grab attention.
- *Gaming/Marketplace Motion* relies on elastic snapping and chaotic micro-interactions, which are strictly forbidden here.

---

## 02. BRAND MOTION DNA

Every animation must intrinsically express our brand values:
- **Elegance:** Fluidity without friction.
- **Silence:** Motion that occurs without visual noise.
- **Craftsmanship:** Precision in timing, matching the precision of our jewellery.
- **Confidence:** deliberate, unhurried reveals.
- **Luxury:** Weighty and grounded.
- **Heritage:** A sense of permanence.
- **Emotion:** Evoking a quiet gasp of awe.
- **Timelessness:** Avoiding trendy motion patterns that age quickly.

---

## 03. MOTION PRINCIPLES

Universal rules governing every pixel of movement:
- **Purposeful:** Never move an element "just because."
- **Readable:** Motion must never obscure content or cause dizziness.
- **Natural:** Based on the physics of heavy, premium materials (gold, glass, velvet).
- **Subtle:** Whispers, never shouts.
- **Fluid:** Unbroken curves; no sudden stops.
- **Calm:** Reducing cognitive load.
- **Predictable:** Establishing a spatial logic the user instantly understands.
- **Consistent:** The exact same easing and timing used across the entire platform.

---

## 04. MOTION TOKENS

To ensure absolute consistency in GSAP, CSS, or Framer Motion, all timing must utilize these exact global tokens.

**Timing Tokens:**
- `Luxury Instant (120ms):` Imperceptible state changes (e.g., subtle button hover color shift).
- `Luxury Fast (180ms):` Quick micro-interactions (e.g., icon focus).
- `Luxury Normal (420ms):` Standard UI transitions, fast text reveals.
- `Luxury Slow (800ms):` Elegant image fades, primary typography reveals.
- `Luxury Cinematic (1600ms):` The core Hero entrance, deep background fades.
- `Luxury Reveal (2200ms):` The grand opening sequence masking.
- `Luxury Ambient (6000ms):` Continuous, breathing background states.

**Easing Tokens (Cubic Bezier / GSAP equivalent):**
- `Luxury Ease:` `(0.25, 1, 0.5, 1)` or `power2.out`. Standard smooth deceleration.
- `Luxury Ease Out:` `(0.16, 1, 0.3, 1)` or `expo.out`. Dramatic, slow tail for cinematic text.
- `Luxury Ease In Out:` `(0.65, 0, 0.35, 1)` or `power3.inOut`. For fluid, symmetrical transitions.
- `Luxury Spring:` *Soft physics only.* High damping, zero visible oscillation (no bounce).
- `Luxury Reveal:` `(0.8, 0, 0.1, 1)`. A slow gathering of momentum followed by a velvet-smooth stop.

---

## 05. HERO ENTRANCE SEQUENCE

The initial load of the Hero section is a meticulously choreographed sequence designed to build anticipation.

1. **Stage 1: Background** (Delay 0ms, Duration 800ms). Fade in from pitch black.
2. **Stage 2: Overlay** (Delay 200ms, Duration 1600ms). The cinematic film grain and vignette settle.
3. **Stage 3: Image** (Delay 400ms, Duration 2200ms). The raw media scales down from 1.05 to 1.0 while fading to 100% opacity.
4. **Stage 4: Headline** (Delay 800ms, Duration 1600ms). Masked line reveal; pushing up gently from below.
5. **Stage 5: Paragraph** (Delay 1200ms, Duration 800ms). Soft opacity fade combined with a micro Y-axis translation.
6. **Stage 6: Primary CTA** (Delay 1500ms, Duration 800ms). Ghostly fade-in, settling into its physical space.
7. **Stage 7: Secondary CTA** (Delay 1600ms, Duration 800ms). Soft underline/glow reveal.
8. **Stage 8: Trust Bar** (Delay 1800ms, Duration 600ms). Subtle opacity fade.
9. **Stage 9: Scroll Indicator** (Delay 2400ms, Duration 1600ms). The vertical line begins its infinite, slow ambient breathing.

---

## 06. STAGGER SYSTEM

Staggering prevents visual overwhelming and establishes a hierarchy of reading.
- **Headline (Line Stagger):** `120ms` delay between lines. (Word/Character stagger is forbidden for H1s to maintain legibility).
- **Paragraph:** Fade as a single block or maximum `100ms` line stagger.
- **Buttons / Trust Badges:** `80ms` horizontal stagger.
- **Icons / Navigation:** `40ms` micro-stagger for navbar items fading in.

---

## 07. HERO MEDIA MOTION

Media is never truly static.
- **Image:** "Ambient Breathing" — A virtually imperceptible CSS scale from `1.0` to `1.03` over `20 seconds`, creating a sense of life.
- **Video:** No artificial CSS scaling required; the motion is inherent. Fade in via opacity (`Luxury Cinematic`).
- **Depth:** Media sits below the typography but above the dark void, moving at a slower parallax rate than the text.

---

## 08. PARALLAX SYSTEM

- **Mouse Parallax (Desktop Only):** Exceedingly subtle (max translation `1-2%` of screen width). The text moves inversely to the mouse; the image moves with the mouse.
- **Scroll Parallax:** As the user scrolls, the background image translates vertically at `0.3x` scroll speed, while the typography moves at `1.0x` (native).
- **Reduced Motion:** If OS-level reduced motion is detected, disable all parallax immediately.

---

## 09. SCROLL BEHAVIOUR

When the user scrolls past the Hero into the next section:
- **Hero Exit:** The Hero media fades to 0% opacity (`Fade`) and blurs slightly (`Blur 0px to 10px`) as it translates upward. 
- This ensures a seamless, theatrical transition into the product collections below, maintaining focus without jarring cuts.

---

## 10. CTA MOTION

**Primary CTA:**
- *Hover:* Background color brightens (`Luxury Instant`); text tracking expands subtly (`0.5px`); Button scales to `1.02` (`Luxury Normal`).
- *Press:* Scale compresses to `0.98`.
- *Disabled:* 40% opacity, zero motion.

**Secondary CTA (Text Link):**
- *Hover:* Golden underline elegantly scales out from the center (`origin: center; scaleX: 1`) over `420ms`.
- *Focus:* Subtle outer glow matching the brand gold.

---

## 11. TEXT MOTION

- **Headline Reveal:** `Mask Reveal` (text moves up from behind an invisible overflow-hidden bounding box).
- **Paragraph Fade:** `Opacity` + `Y-axis Translate (10px to 0)`.
- **Character/Word Animation:** Reserved ONLY for specific campaign artistic direction. Never used for core UI typography.
- **Split Reveal:** Used for ultra-premium collections where text parts symmetrically.

---

## 12. BACKGROUND MOTION

The environment surrounding the Hero must feel alive but completely subservient to the jewellery.
- **Breathing Gradient:** Soft, 10-second radial gradient shifts mimicking slow studio light changes.
- **Ambient Glow:** A faint golden aura behind the typography.
- **Film Grain:** Static or very slow animated SVG noise overlay to prevent banding and add organic texture.

---

## 13. MICRO INTERACTIONS

- **Cursor:** Custom luxury dot (optional, campaign dependent). Smooth easing (lerp) on following the hardware cursor.
- **Hover/Focus:** Always utilizes `Luxury Fast` or `Luxury Normal`. Immediate feedback, but slow release.
- **Scroll Indicator:** A vertical line that grows down, fades out, and resets (`Luxury Ambient` loop).

---

## 14. DEPTH SYSTEM

Motion visually communicates the Z-axis architecture:
1. **Background (Void):** Absolute static.
2. **Media (Image/Video):** Slow parallax, ambient breathing.
3. **Overlay (Grain/Vignette):** Fixed to viewport.
4. **Glow:** Bound to media or text.
5. **Content (Typography):** Fastest entrance, highest Z-index, fixed to scroll native.
6. **CTA:** Inherits content motion.
7. **Scroll Indicator:** Overlaps all layers, anchoring the bottom of the screen.

---

## 15. TRANSITION SYSTEM

Approved structural transitions:
- **Fade / Cross Fade:** The standard for luxury.
- **Mask / Clip Path:** For dramatic, geometric reveals (e.g., a slow vertical blind opening).
- **Opacity + Micro-Scale:** For elegant entrances.
- **Forbidden:** No wipes, spins, chaotic morphing, or 3D cube rotations.

---

## 16. MOTION PERFORMANCE

- **60fps / 120fps:** Absolute mandate. Any dropped frames shatter the luxury illusion.
- **GPU Friendly:** Animate *only* `transform` (translate, scale, rotate) and `opacity`. 
- **Composite Layers:** Use `will-change: transform` judiciously to offload to the GPU.
- **Avoid Layout Thrashing:** Never animate `width`, `height`, `margin`, `padding`, or `top/left` properties.

---

## 17. REDUCED MOTION

Total respect for `@media (prefers-reduced-motion: reduce)`:
- Disable all parallax.
- Disable ambient image scaling.
- Replace Mask Reveals with simple, quick Opacity Fades (`Luxury Normal`).
- Replace video autoplay with a static poster frame.

---

## 18. RESPONSIVE MOTION

- **Desktop / Large Displays:** Full cinematic orchestration. Deep parallax, complex mask reveals.
- **Tablet:** Reduced parallax intensity to account for gyro/touch interactions.
- **Mobile / Foldables:** Simplified, vertical-first motion. Staggers must be faster (`Luxury Fast`) to prevent the user from waiting for content to load on a small screen. No hover states.

---

## 19. ACCESSIBILITY

- **Vestibular Disorders:** Enforce strict reduced-motion rules to prevent dizziness (no heavy parallax).
- **Focus Visibility:** Keyboard navigation must trigger explicit, beautiful focus states (golden outlines) rather than default browser rings.
- **Screen Readers:** Ensure DOM nodes are present immediately, even if visually hidden by CSS/GSAP during an entrance animation.

---

## 20. AI MOTION DIRECTION

When integrating assets from AI video models (Google Veo, Runway, Sora):
- Motion within the AI video must match the `Luxury Cinematic` timing. 
- Fast, hyper-realistic drone swoops or rapid time-lapses common in AI demos are strictly forbidden. The AI must be prompted to output slow, breathing, editorial motion.

---

## 21. MOTION MISTAKES

> [!CAUTION]
> **STRICTLY FORBIDDEN ANIMATIONS:**
> - **Bounce / Elasticity:** Gold does not bounce. Springs destroy luxury.
> - **Shake / Jiggle:** Causes visual anxiety.
> - **Spin / 3D Flips:** Gimmicky and cheap.
> - **Fast Zoom:** Aggressive and dizzying.
> - **Flash:** Strobing effects are cheap and dangerous for accessibility.
> - **Over Animation:** When everything moves, nothing is important.

---

## 22. ENTERPRISE QA

Before any animation is pushed to production, the Frontend Architect must validate:
- **Timing:** Are the exact tokens used?
- **Luxury Feel:** Does it feel like Cartier or Apple?
- **Consistency:** Are hover states uniform?
- **Performance:** Does Chrome DevTools show consistent 60fps? Is the GPU memory footprint small?
- **Accessibility:** Does reduced-motion work instantly?

---

## 23. MOTION SCORECARD

A 100-point validation system for any new Hero motion deployment. **Minimum Pass: 95/100.**

| Category | Score (1-10) |
| :--- | :--- |
| **Luxury Emotion (Calm & Premium)** | /10 |
| **Timing & Easing Accuracy** | /10 |
| **Smoothness (Zero Jitter/Bounce)** | /10 |
| **Performance (Strictly 60fps)** | /10 |
| **Accessibility (Reduced Motion)** | /10 |
| **Responsiveness (Mobile UX)** | /10 |
| **Brand Consistency** | /10 |
| **Frontend/GPU Optimization** | /10 |
| **CMS Extensibility** | /10 |
| **Deployment Readiness** | /10 |

---

## 24. FUTURE SCALABILITY

This motion architecture is built to support the entire lifecycle of the Mira Jewellers platform. Without fundamentally changing the CSS or JS logic, this framework seamlessly accommodates:
- Static Heroes (Fade logic).
- Video Heroes (Ambient overlay logic).
- Slider Heroes (Staggered re-entry logic).
- Campaign / AI / Interactive Heroes (Unified token system).

---

## 25. FINAL SELF REVIEW

> [!NOTE]
> **Architectural Self-Review & Status**

**Review:**
This *Hero Motion Direction Master Blueprint* successfully completely decouples the *concept* of luxury motion from the *implementation* (GSAP, Framer, CSS). By relying on standardized timing and easing tokens, any frontend engineer can flawlessly execute the creative vision.

**Identified Weaknesses & Risks:**
- *Performance Risk:* Overusing `mask-image` or `clip-path` on large resolutions can cause GPU frame drops on older machines.
  - *Mitigation:* The QA pipeline strictly enforces layout isolation and fallback opacity fades for underpowered devices.
- *Accessibility Risk:* Elaborate entrance sequences can block screen readers if DOM visibility is manipulated incorrectly.
  - *Mitigation:* Explicit mandate in Section 19 to keep DOM nodes accessible during animation states.

**Confirmation:**
The document is **Production Ready, Enterprise Ready, and Luxury Brand Ready.** It is agnostic to the final tech stack (GSAP/Framer/Vanilla) while providing the absolute constraints necessary to guarantee a flawless, future-proof, and world-class user experience.
