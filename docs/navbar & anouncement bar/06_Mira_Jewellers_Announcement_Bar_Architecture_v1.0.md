# Architectural Blueprint: Mira Jewellers Luxury Announcement Bar

This document establishes the permanent architectural blueprint for the design, UX, interaction, accessibility, and engineering execution of the Mira Jewellers Announcement Bar. It serves as the single source of truth for design system specialists, frontend architects, and future engineering implementations.

---

## Section 1: Business Purpose

The Announcement Bar at the topmost layer of the viewport serves as a highly visible, micro-content display zone. In the context of a luxury jewellery brand in West Bengal, India, targeting High Net Worth Individuals (HNWIs) and bridal customers, the announcement bar must serve three critical business objectives:

1. **Establish Immediate Trust & Authenticity:** 
   In the Indian luxury jewellery market, trust is the primary barrier to digital engagement and online transaction. By displaying critical compliance metrics (e.g., "100% HUID Hallmarked Gold," "IGl & GIA Certified Diamonds," "Insured Free Delivery"), we proactively resolve safety anxieties before the user begins browsing.
2. **Promote Premium Collections & Seasonal Campaigns:**
   Bridal campaigns (e.g., *Vivah Utsav*) and cultural festivals (e.g., *Dhanteras*, *Durga Puja*) represent high-velocity sales windows. The bar drives targeted traffic to specific landing pages without invading the user's focus with heavy pop-ups.
3. **Drive High-Value Offline Interactions:**
   High-value bridal purchases require tactile engagement. Promoting private in-store consultations ("Book an Exclusive Bridal Consultation in Kolkata") directly supports the brick-and-mortar retail funnel.

---

## Section 2: UX Strategy

Our UX strategy adheres to the philosophy of the **"Invisible Interface"**—design that serves the user effortlessly without drawing unearned attention. 

```
+-------------------------------------------------------------+
| [Trust Badge]  100% BIS Hallmarked Gold  [Action Link]      | <-- Announcement Bar (Calm, 32px)
+-------------------------------------------------------------+
|    M  I  R  A   J  E  W  E  L  L  E  R  S                    | <-- Global Navbar
+-------------------------------------------------------------+
```

* **Ideal Customer Journey:** 
  Upon landing, the customer's eye naturally sweeps from top to bottom. The announcement bar introduces trust credentials *first*, validating the brand's premium status before the user engages with the navbar and hero visual.
* **Visual Attention Budget:** 
  The announcement bar operates on a low-attention budget (approx. 5–10% of total cognitive load). It should utilize highly restrained styling (no vibrant primary reds or flashing backgrounds). Colors must belong to the secondary luxury palette.
* **Navigation Harmony:** 
  The bar acts as a utility layer sitting above the main navbar. It must never visually compete with the navigation links. Transitions must be gentle and timed to coincide with natural pauses in reading.

---

## Section 3: Visual Hierarchy

The spatial design of the Announcement Bar is built on mathematical grid consistency and luxury editorial layout principles:

* **Dimensions & Spacing:**
  * **Height:** Fixed at `32px` on desktop and `36px` on mobile (to allow a slightly larger tap target for links).
  * **Padding:** Vertical `6px` / `8px` depending on viewport; Horizontal `24px` on desktop, `16px` on mobile.
* **Typography Hierarchy:**
  * **Family:** Premium, high-contrast Sans-serif (e.g., Inter, Montserrat, or custom brand typeface) or a delicate Serif for editorial campaigns.
  * **Size:** `11px` (desktop) to `12px` (mobile). Anything larger feels cheap; anything smaller risks legibility.
  * **Weight:** Light (`300`) or Regular (`400`). Bold weights are prohibited to prevent visual heaviness.
  * **Letter Spacing:** Extended to `0.1em` or `1.5px` to project an elegant, spaced luxury aesthetic.
  * **Text Transform:** `uppercase` for short, structural messages; `none` for descriptive or longer announcements.
* **Icon Usage:**
  * **Format:** Micro-icons (12px size) aligned horizontally with text. Icons must use thin, single-pixel strokes.
  * **Spacing:** A fixed `6px` space between the icon and text.
* **Negative Space & Reading Flow:**
  * The text is horizontally centered by default. The content block maintains at least `64px` of negative space on both sides to prevent proximity to borders or structural controls.

---

## Section 4: Content Strategy

The content system must accommodate diverse marketing, operational, and trust-building messaging. The architecture supports the following categories:

| Campaign Type | Sample Message String | Target Link | Icon Metaphor |
| :--- | :--- | :--- | :--- |
| **Trust/Compliance** | 100% BIS Hallmarked Gold & GIA Certified Diamonds | `/trust-authenticity` | Shield, Checkmark |
| **Bridal/Wedding** | Explore the Rajwada Bridal Collection | `/collections/rajwada` | Diamond, Ornament |
| **Operational** | Complimentary Insured Delivery Across India | `/delivery-shipping` | Package, Globe |
| **Retail Appointment** | Book a Private Consultation at our Kolkata Store | `/book-appointment` | Calendar, Store |
| **Cultural/Festival** | Shubh Dhanteras: Enjoy 0% Making Charges | `/offers/dhanteras` | Sparkles, Coin |
| **Market Update** | Live 24K Gold Rate: ₹X,XXX/g (Updated Hourly) | `/gold-rates` | Trend-Up, Info |

---

## Section 5: Content Rotation Strategy

To showcase multiple campaigns without overwhelming the user, the component uses an intelligent message rotation engine:

* **Modes of Operation:**
  * **Single Message Mode:** Displays a static high-priority message (e.g., during major festival launches).
  * **Auto-Rotating Mode:** Cycles through a maximum of three messages. Cycling more than three causes cognitive exhaustion.
* **Interaction Overrides:**
  * **Pause on Hover:** If the user hovers the cursor over the bar, the rotation timer freezes.
  * **Pause on Focus:** If a screen reader or keyboard user focuses on a link inside the bar, rotation halts immediately to prevent the target link from changing dynamically.
* **Transition Settings:**
  * **Rotation Interval:** 6000ms to 8000ms. Fast cycles (e.g., 3000ms) induce user anxiety.
  * **Transition Timing Function:** Cubic-bezier (`0.25, 1, 0.5, 1`) representing a premium, easing-out motion.
* **CMS Compatibility:** The system must accept JSON payloads containing message strings, priority rankings, start/end dates, and optional target URLs.

---

## Section 6: Animation Language

Luxury animation is characterized by restraint, deceleration, and micro-motions. 

* **Allowed Movements:**
  1. **Fade (Opacity):** Transition from `opacity: 0` to `opacity: 1` over `600ms`.
  2. **Soft Vertical Slide-Fade:** A micro-translation where incoming text enters from `y: 4px` while fading in, and outgoing text exits to `y: -4px` while fading out.
  3. **Duration:** All transitions must complete within `500ms` to `700ms`.
* **Prohibited Movements (The "Cheap Web" Filter):**
  * **Marquees/Infinite Scrolls:** Text continuously moving horizontally is banned. It feels distracting and cheap.
  * **Bouncing/Wiggling:** Micro-animations intended to force clicks.
  * **High-contrast Flashing:** Shifting backgrounds between contrasting colors.

---

## Section 7: Responsive Behaviour

The Announcement Bar adapts gracefully across all responsive breakpoints:

```
[Desktop View (1200px+)]
+-----------------------------------------------------------------------------------------+
| (Icon)  100% BIS Hallmarked Gold & GIA Certified Diamonds  |  Learn More ->            |
+-----------------------------------------------------------------------------------------+

[Mobile View (375px)]
+-----------------------------------------------+
| (Icon)  100% BIS Hallmarked Gold & GIA... ->  | <-- Text truncated or wrapped cleanly
+-----------------------------------------------+
```

* **Desktop & Laptop (1024px+):** Centers text, displays full message strings, includes optional secondary CTA text (e.g., "Learn More").
* **Tablet (768px - 1023px):** Hides secondary CTA text, displays primary announcement message with touch-friendly spacing.
* **Mobile (Under 768px):** 
  * Character limit enforced at `45 characters` to prevent multi-line wrapping that increases the bar's height.
  * Text scales down slightly (`11px` to `11.5px`) with a tap target occupying the full height of the bar.

---

## Section 8: Accessibility (WCAG Compliance)

Accessibility is baked into the semantic architecture rather than added as an afterthought:

* **ARIA Live Region:** 
  The carousel wrapper must use `aria-live="polite"` so screen readers read changes only when the user is idle. If the user interacts with the bar, switch to `aria-live="off"` to prevent annoying interruptions.
* **Contrast Ratios:** 
  The text-to-background contrast ratio must satisfy WCAG AAA standards (minimum `7:1`).
* **Keyboard Management:** 
  All interactive components (e.g., navigation arrows or text links) must be reachable via `Tab` with a highly visible custom focus state.
* **Reduced Motion:** 
  If the browser detects `prefers-reduced-motion: reduce`, all slide-and-fade animations must instantly fallback to an immediate, non-animated jump cut or simple fade.

---

## Section 9: Performance Guardrails

The Announcement Bar sits at the very top of the DOM. Poorly coded components here will trigger Cumulative Layout Shift (CLS) for the entire page.

* **Layout Shift Prevention:** 
  The parent container must reserve space using a fixed height (`32px` on desktop) and `contain-intrinsic-size` or aspect-ratio rules before the JavaScript runs.
* **Hardware Acceleration:** 
  All active sliding/fading elements must use CSS `transform` (utilizing `translate3d`) and `opacity` properties to ensure execution takes place on the GPU compositor thread, keeping paint and repaint cycles to zero.
* **Initialization Order:** 
  The Announcement Bar must render statically in HTML. Hydrating rotation scripts must execute asynchronously without blocking critical CSS rendering.

---

## Section 10: Future Scalability

The Announcement Bar architecture includes extension hooks for high-end digital roadmap features:

1. **Live Gold Price Feed Integration:** 
   An API micro-service hook to fetch current gold rates from local chambers of commerce in West Bengal, displaying them dynamically (e.g., "Today's 22K Gold Rate: ₹5,840/g").
2. **Contextual AI Prompts:** 
   Based on user behavior (e.g., cart value or visit count), the bar shows tailored alerts (e.g., "Your cart qualifies for Free Insured Bridal Shipping").
3. **Geo-Location Targeting:** 
   Detects users in West Bengal to show regional store updates (e.g., "Visit our Gariahat Flagship Store this Weekend").
4. **Multi-Language Selector Sync:** 
   Switches message strings dynamically when the customer toggles language settings between English, Bengali, and Hindi.

---

## Section 11: Component States

The lifecycle of the Announcement Bar includes explicit visual states:

```
[Default]       ------------------>  [Hover] (Subtle color shift, underline)
   |                                    |
   v                                    v
[Loading] (Shimmer pulse) -------->  [Error/Maintenance] (Fades out, falls back to default trust message)
```

* **Default:** Background is semi-opaque glass; text is clear and readable.
* **Hover (Interactive):** Underline appears under action text; background opacity shifts by `5%`.
* **Focus:** Standard focus ring around links, pausing rotation indefinitely.
* **Active:** The state when a click occurs, showing visual feedback before redirect.
* **Loading/Hydration:** A subtle, low-frequency shimmer effect over the text block during initial API fetch.
* **Collapsed/Closed:** Option to dismiss the bar (if user clicks 'close'). The space collapses to `0px` with a smooth transition, adjusting the navbar position below it.

---

## Section 12: Design Tokens (Architectural Intent)

* **Color Palette (Intent):**
  * **Background:** Deep Luxury Charcoal (e.g., #111111) or Gold-Bronze Pearl (e.g., #1A1612) depending on theme. 
  * **Text/Primary:** Pristine Off-White (e.g., #F5F5F7).
  * **Accent/Highlight:** Warm Champagne Gold (e.g., #D4AF37) for links or key trust badges.
* **Materiality (Glass Effect):**
  * High-end backdrop blur filter (approx. `10px` to `15px` blur) combined with a semi-transparent background fill (`85%` opacity) to allow the hero imagery below to bleed through elegantly when scrolling.
* **Borders:**
  * Thin bottom border (e.g., `0.5px` border with `10%` opacity gold color) to separate the bar from the navigation header.

---

## Section 13: Integration Strategy

The Announcement Bar is the crown of the header assembly. It integrates with existing systems as follows:

* **Navbar Integration:** 
  The navbar's sticky position top calculation must dynamically adapt if the announcement bar is closed or height-adjusted.
* **Search Integration:** 
  When the full-screen search overlay is active, the announcement bar must fade out to preserve search focus.
* **CMS Hook:** 
  The component must poll a headless CMS endpoint (e.g., `/api/announcements`) to fetch active campaign objects.
* **Analytics Event Schema:** 
  Clicks on the announcement bar must dispatch custom events to the data layer:
  ```json
  {
    "event": "announcement_click",
    "campaign_id": "dhanteras_2026",
    "position": 1,
    "destination_url": "/offers/dhanteras"
  }
  ```

---

## Section 14: Engineering Notes

For the future developers translating this blueprint to code, adhere to these technical guardrails:

* **Semantic Markup:** 
  Use a `<aside>` or `<section>` container wrapping an `<div role="region" aria-label="Announcement Bar">`. Avoid nested division hell.
* **CSS Layout:** 
  Use `CSS Grid` or `Flexbox` for alignment. Never use absolute positioning for content centering.
* **JavaScript Lifecycle:**
  * The rotation cycle must use `setInterval` managed inside a standard custom hook or class module.
  * Listeners for `mouseenter`, `mouseleave`, `focus`, and `blur` must trigger clear timers to freeze/unfreeze cycles safely.
* **React Migration Path:**
  Ensure the HTML/CSS matches standard JSX structures. State variables like `activeMessageIndex` and `isPaused` will manage active render passes.

---

## Section 15: Success Metrics

The architectural success of the announcement bar will be evaluated against these performance indicators:

1. **Trust Lift (Engagement):** A `15%` increase in clicks on the trust page link from the homepage.
2. **Conversion Impact:** A measurable lift in click-through rates (CTR) on bridal appointment bookings via the announcement bar link.
3. **Accessibility Score:** 100% compliance score on Lighthouse A11y tests, with zero focus traps or contrast violations.
4. **Performance Integrity:** Zero Cumulative Layout Shift (CLS) contribution (`CLS = 0.00`).
5. **Luxury Experience Rating:** Visual layout testing shows clean alignment, zero overlap, and smooth animations even on lower-tier mobile viewports.
