# MIRA JEWELLERS — HERO SECTION UI/UX MASTER PLAN
**Phase 01: Strategy, Architecture, and Experience**

---

## 1. Hero Purpose
**The 3-Second Objective**
Upon landing, the user must experience an immediate, visceral reaction to the breathtaking beauty and craftsmanship of Mira Jewellers. The Hero should not feel like an e-commerce storefront; it must feel like stepping into an exclusive, high-end boutique. It must evoke trust, heritage, and modern luxury.

**The Natural Action**
The user should naturally feel compelled to explore the high-margin collections. The primary instinct should be a desire to "discover more" rather than an aggressive "buy now" push, leading them fluidly into the Bridal or Fine Jewellery galleries.

---

## 2. Information Hierarchy
To guide the eye flawlessly, the visual importance is strictly ordered:
1. **Primary Visual (The Anchor):** A cinematic, high-resolution lifestyle or macro composition that completely arrests the user's attention.
2. **Headline (The Hook):** A short, evocative, and emotionally resonant typographic statement.
3. **Primary CTA (The Action):** An elegant, high-contrast button drawing the user toward discovery.
4. **Subheading (The Context):** A single poetic sentence establishing the core value proposition (Gold, Silver, BIS Hallmark).
5. **Secondary CTA & Trust Signals (The Reassurance):** Subtle text links and minimal badges to build immediate credibility without cluttering the aesthetic.

---

## 3. Hero Layout
**Desktop (1024px - 1440px)**
- *Strategy:* **Asymmetric Split Composition (40/60).**
- *Reasoning:* A split layout separates the typography from the complex imagery. Text sits on a clean, solid luxury background (or a heavily frosted glassmorphic card), ensuring 100% legibility while allowing the imagery on the right to breathe without interference.

**Ultra-wide (1440px+)**
- *Strategy:* **Contained Max-Width (~1440px).**
- *Reasoning:* To prevent the layout from stretching infinitely. The background may bleed to the edges, but the core content remains centered, maintaining editorial, magazine-like proportions.

**Tablet (768px - 1024px)**
- *Strategy:* **Tightly Constrained Split or Stacked.**
- *Reasoning:* Depending on aspect ratio, the split narrows, or shifts to a vertical stack where the image takes priority.

**Mobile (320px - 767px)**
- *Strategy:* **Vertical Stack (100svh).**
- *Reasoning:* Mobile is inherently vertical. The media takes the top 55% of the screen. The text and CTAs take the bottom 45% on a solid, dark luxury background to ensure absolute legibility and easy thumb-reach for the CTAs.

---

## 4. Content Strategy
- **Headline:** Short, punchy, serif-driven. (e.g., *“Timeless Craftsmanship. Purest Gold.”*)
- **Subheading:** Contextual and refined. (e.g., *“Discover exclusive bridal collections and everyday luxury, masterfully crafted in 100% BIS Hallmarked 24K Gold and Premium Silver.”*)
- **Primary CTA:** Action-oriented but soft. (e.g., *“Explore the Bridal Collection”*)
- **Secondary CTA:** High-touch service. (e.g., *“Book a Consultation”*)
- **Trust Message:** Minimal and authoritative. (e.g., *“✓ 100% BIS Hallmarked | Certified Purity”*)

---

## 5. Hero Visual Strategy
- **Media Type:** **Cinematic Lifestyle Photography mixed with Macro Textures.**
- *Reasoning:* Flat product shots feel clinical. A lifestyle image featuring a model wearing the jewellery under dramatic, chiaroscuro lighting (deep shadows, warm gold highlights) creates an emotional connection.
- **Aesthetic:** **Dark Luxury.**
- *Reasoning:* Gold and silver inherently pop against deep charcoals, midnight blues, or rich blacks. This contrast creates a premium, museum-like display.
- **Texture:** A very subtle, almost imperceptible film grain overlay can be applied to the imagery to make it feel cinematic and organic rather than flatly digital.

---

## 6. Visual Composition
- **Whitespace & Negative Space:** The layout will utilize massive negative space. Elements should never feel crowded. The silence around the text is as important as the text itself.
- **Golden Ratio:** The focal point of the image (e.g., the glowing pendant or the model's eye) will sit precisely on the golden ratio intersection (approximately 1/3 from the right, 1/3 from the top).
- **Eye Flow:** A graceful **Z-pattern**. The eye enters at the logo (top left), drifts to the imagery (top right), sweeps down to the Headline (bottom left), and settles on the CTA.
- **Typography Balance:** A massive, elegant Serif for the headline paired with a highly legible, geometrically tracked Sans-Serif for the subheading.

---

## 7. Interaction Philosophy
- **Hover Behaviour:** Micro-interactions only. The Primary CTA will have a slow, elegant color fill or a subtle glow. The Secondary CTA will feature a smooth underline expansion.
- **Timing:** Interactions should use luxury easing curves (e.g., `cubic-bezier(0.25, 0.46, 0.45, 0.94)`). Transitions should take ~400ms. "Luxury takes its time."
- **Mouse Movement:** A very subtle parallax effect on the background image. As the user moves the mouse, the image shifts slightly in the opposite direction, creating a high-end sense of depth.

---

## 8. Animation Philosophy
- **Entrance Animation:** A staggered, fluid reveal.
  - Image fades in slowly over 1.5s.
  - Headline masks in smoothly from the bottom over 0.8s (a "reveal" rather than a "slide").
  - Subheading and CTAs fade in (1s) with a microscopic upward drift.
- **Scroll Behaviour:** As the user begins to scroll down, the Hero text should not simply disappear; it should fade out and drift slightly upward, dissolving seamlessly into the background to introduce the next section.

---

## 9. Accessibility
- **Contrast Ratios:** By strictly separating text from complex image backgrounds (using the split layout or heavy gradient scrims), we guarantee WCAG AAA compliance for text contrast.
- **Reading Order:** Logical DOM structure matching the visual hierarchy.
- **Focus Order:** Skip Link → Nav → Headline → Primary CTA → Secondary CTA.
- **Reduced Motion:** Fully respect `prefers-reduced-motion: reduce`. If active, disable all parallax, scroll drifts, and staggered reveals, replacing them with simple, instant opacity fades.

---

## 10. Responsive Behaviour
- **Mobile Viewport Height:** Utilize `100svh` (small viewport height) to prevent the Hero section from resizing jarringly when mobile browser UI bars collapse/expand during scrolling.
- **Foldables & Large Displays:** The grid system will be heavily constrained. Instead of stretching images uncontrollably on ultra-wides, the media will scale proportionally within a fixed maximum boundary, ensuring the golden ratio composition is never broken.

---

## FINAL DESIGN REVIEW & MITIGATION
*Self-Review of the Master Plan:*

**Identified Weaknesses & Risks:**
1. **Visual Risk:** If the client uploads a light-colored image in the future, the "Dark Luxury" aesthetic could break, rendering the text illegible if it ever overlaps.
2. **UX Problem:** A 100svh mobile stack might hide the primary CTA below the fold on extremely short devices (e.g., iPhone SE in landscape).
3. **Scalability Risk:** Hardcoding the split layout might limit flexibility for seasonal campaigns that demand full-screen video.

**Plan Improvements & Mitigation:**
- *Mitigation 1 (Visual):* The CSS architecture MUST include a dynamic text-protection layer (a subtle, multiplying gradient scrim) that guarantees contrast regardless of the underlying image.
- *Mitigation 2 (UX):* On mobile, the media height will be capped dynamically (`max-height: 50vh`), ensuring the Headline and CTAs are strictly anchored above the fold, regardless of device dimensions.
- *Mitigation 3 (Scalability):* The HTML structure will use a modular wrapper (`<div class="hero-media-wrapper">` vs `<div class="hero-content-wrapper">`) that allows the CSS grid to be easily toggled between a "Split" variant and a "Full-Bleed" variant via a single modifier class (e.g., `.site-hero--full-bleed`).
