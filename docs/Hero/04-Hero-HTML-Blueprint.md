# MIRA JEWELLERS — HERO SECTION HTML BLUEPRINT
**Phase 04: Enterprise DOM Architecture**

---

## 1. Semantic HTML Strategy
*Building a machine-readable, highly accessible document outline.*

- **Why `<section>`?** The Hero represents a distinct, thematic part of the document. Wrapping it in a `<section>` creates a semantic landmark that explicitly tells browsers and screen readers where the primary promotional content lives.
- **Inner Semantic Elements:**
  - `<article>` or `<div>`: Used for the Content Wrapper to group the typography contextually.
  - `<figure>`: Wraps the visual media (Image/Video), giving semantic weight to the visual asset.
  - `<h1>`: Exclusively used for the main Headline. There will only be one `<h1>` in the entire DOM.
  - `<p>`: Used for the Subheading to prevent polluting the heading outline with `<h2>` tags for stylistic purposes.
  - `<a>`: Used for all CTAs, as they navigate the user to collections (buttons `<button>` are strictly reserved for on-page interactions like closing modals, not navigation).
- **Landmark Strategy:** The root `<section>` will be explicitly linked to the `<h1>` via `aria-labelledby` to create a named region for assistive technologies.

---

## 2. DOM Blueprint
*Structural parent-child hierarchy (No implementation code).*

```text
Hero Section (Section)
    Hero Container (Div)
        Hero Media Wrapper (Figure)
            Decorative Layer (Div)
            Hero Image/Video (Picture/Video)
            Gradient Overlay (Div)
        Hero Content Wrapper (Div / Article)
            Campaign Slot (Div)
            Hero Headline (H1)
            Hero Subheading (P)
            CTA Group (Div)
                Primary CTA (Anchor)
                Secondary CTA (Anchor)
            Trust Section (Div)
                Trust Icon (SVG)
                Trust Label (Span)
        Accessibility Announcer (Div - Screen Reader Only)
```

---

## 3. Element Responsibility Matrix

| Element Node | Semantic Role | Accessibility Role | Editable (CMS)? | Reusable? |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Section** | `section` | Landmark Region | No | Yes (As Component) |
| **Hero Container** | `div` | Presentation | No | Yes (Global Class) |
| **Media Wrapper** | `figure` | Presentation (Aspect Ratio) | No | Yes |
| **Media Asset** | `img` / `video` | Graphic | **Yes** (Asset URL) | No |
| **Content Wrapper**| `article` / `div`| Grouping | No | Yes |
| **Headline** | `h1` | Heading Level 1 | **Yes** (Text) | No (Only one H1) |
| **Subheading** | `p` | Paragraph | **Yes** (Text) | Yes |
| **CTA Anchor** | `a` | Link | **Yes** (URL, Label) | Yes |
| **Trust Icon** | `svg` | None (`aria-hidden="true"`) | No | Yes |

---

## 4. Accessibility Blueprint
*Ensuring the Hero is fully navigable and inclusive.*

- **ARIA Strategy:** 
  - `aria-labelledby="[id-of-h1]"` on the root `<section>`.
  - `aria-hidden="true"` applied strictly to background images, gradient overlays, and decorative SVGs to hide visual noise from screen readers.
- **Heading Strategy:** The DOM outline is preserved. The `<h1>` introduces the page.
- **Focus Order / Reading Order:** The DOM order matches the visual order precisely. The browser will read: Headline → Subheading → Primary CTA → Secondary CTA. 
- **Keyboard Behaviour:** The Primary CTA receives the first `<kbd>Tab</kbd>` focus after the Navbar. Focus rings will be highly visible.
- **Decorative Elements:** All absolute-positioned textures, particles, or overlays will be entirely hidden from the accessibility tree.

---

## 5. CMS Compatibility
*DOM regions specifically decoupled for future Admin Panel injection.*

The following text/attribute nodes are designated as CMS-injectable slots:
1. **Headline:** Inner text of the `<h1>`.
2. **Subheading:** Inner text of the `<p>`.
3. **Primary CTA:** Both the `href` attribute and the inner text of the `<a>`.
4. **Secondary CTA:** Both the `href` attribute and the inner text of the `<a>`.
5. **Hero Image:** The `srcset` and `src` attributes of the `<picture>`/`<img>` elements.
6. **Hero Video:** The `src` attribute of the `<source>` tag within `<video>`.
7. **Trust Message:** Inner text of the Trust label `<span>`.
8. **Campaign Badge:** Inner text of the optional Campaign `<slot>` container.

---

## 6. SEO Blueprint
*Optimizing the structural payload for search engine crawlers.*

- **H1 Ownership:** The `<section>` exclusively owns the H1. It holds the highest semantic weight on the page.
- **Semantic Importance:** By separating the media `<figure>` from the text `<article>`, crawlers can easily parse the core value proposition without getting tangled in complex DOM nesting.
- **Image Alt Ownership:** The `<img alt="...">` attribute acts as a direct SEO keyword opportunity (e.g., "Mira Jewellers 24K Bridal Gold Necklace").
- **Internal Linking:** The CTA `href` tags serve as high-authority internal links passing "link juice" directly to high-margin collection pages.

---

## 7. Future Expansion
*How the DOM supports pivots without rewriting HTML.*

- **Festival / Seasonal Hero:** Utilizes data-attributes on the root node (e.g., `data-theme="diwali"`). The CSS reads this attribute and updates CSS Custom Properties. The HTML structure remains untouched.
- **Video Hero:** The `<picture>` element inside the Media Wrapper is simply replaced by a `<video autoplay loop muted>` via CMS. The parent `<figure>` handles the aspect ratio dynamically.
- **Campaign / Offer Hero:** The pre-planned, empty `Campaign Slot` `<div>` is populated with content by the CMS. Because it uses CSS Flexbox/Grid, the Headline naturally shifts downward without breaking the layout.
- **Full Bleed Hero:** A modifier class (e.g., `.site-hero--full-bleed`) is appended to the root `<section>`, shifting the internal Grid layout behavior via CSS, while the DOM tree remains identical.

---

## 8. HTML Naming Philosophy
*A strict, scalable BEM-inspired methodology to prevent global namespace collisions.*

- **Block (Section):** `.site-hero`
- **Elements (Children):** `.site-hero__container`, `.site-hero__media`, `.site-hero__content`, `.site-hero__headline`, `.site-hero__cta`
- **Modifiers (Variants/States):** `.site-hero--full-bleed`, `.site-hero__cta--primary`, `.site-hero__cta--secondary`
- **Utility / State Classes:** `.is-loading`, `.is-visible`, `.sr-only` (Screen reader only).
- *Rule:* Styling is tied strictly to classes. ID selectors (`#`) are used EXCLUSIVELY for JavaScript hooks and ARIA referencing, never for CSS styling.

---

## 9. Validation Checklist
Before HTML Implementation begins, verify:

- [x] Semantic structure complete
- [x] Accessibility complete
- [x] SEO ready
- [x] CMS ready
- [x] Scalable
- [x] Responsive friendly
- [x] Animation ready
- [x] Performance friendly

==========================================================

## FINAL STATUS

> [!TIP]
> **APPROVED**
>
> **Reasoning:**
> The HTML blueprint establishes a bulletproof, semantic, and highly accessible foundation. By rigorously decoupling the visual presentation (CSS Grid/Flex) from the document outline (H1, Article, Figure), the DOM tree is optimized for both screen readers and SEO crawlers. The BEM naming convention guarantees namespace safety, and the strictly defined CMS injection nodes ensure the architecture will survive hand-off to backend developers. The Hero is fully cleared for HTML implementation.
