# MIRA JEWELLERS: MASTER HOMEPAGE LAYOUT BLUEPRINT

> [!NOTE]
> **Document Status**: Final Architectural Blueprint  
> **Target Audience**: Senior UX Architects, Creative Directors, Staff Frontend Engineers, Stakeholders  
> **Brand Identity**: Apple (Precision) + Cartier (Elegance) + Rolex (Timelessness) + Louis Vuitton (Heritage) + Tesla (Performance) + Tanishq (Trust)  

---

## 1. BUSINESS STRATEGY & UX PHILOSOPHY

### Why This Architecture Drives Sales
This blueprint is designed not merely as a catalogue, but as a persuasive journey. By guiding the user from high-level brand aspirations down to logical trust signals, the architecture mimics a premium in-store consultation. It lowers bounce rates through cinematic motion (retaining attention) and increases Conversion Rate (CVR) by strategically placing high-intent CTAs after emotional buy-ins.

### Trust & Premium Perception Strategy
Trust is established through meticulous spacing, flawless typography, and a distinct lack of visual clutter—hallmarks of luxury. Premium perception is maintained by allowing the product photography to breathe. Just as a physical Cartier boutique uses lighting and space to isolate a diamond, this digital layout uses negative space to isolate and elevate the jewellery.

### Emotion & Journey Flow
The user journey moves from **Aspiration (Hero)** to **Desire (Collections)**, to **Validation (Best Sellers/Trust)**, and finally to **Action (Booking/Location)**. The user's eye is guided in an F-pattern on desktop and a vertical scroll on mobile, always landing on the product first, then the narrative, then the CTA.

---

## 2. RESPONSIVE STRATEGY

- **Ultra-wide Screens (1920px+)**: Content is contained within a max-width wrapper (1600px). Cinematic hero images stretch edge-to-edge, but typography and UI controls remain within the comfortable readable zone.
- **Desktop (1440px - 1919px)**: The master layout. Full utilization of F-pattern scanning, multi-column grids (3 or 4 columns for products), and complex hover micro-interactions.
- **Laptop (1024px - 1439px)**: Scaling down typography proportionally. Grids may reduce to 3 columns. Hover states remain critical.
- **Tablet (768px - 1023px)**: Touch-first interactions replace hovers. Horizontal scrolling (carousels) introduced to save vertical space. 2-column product grids.
- **Mobile (320px - 767px)**: Extreme focus on vertical stacking. 1-column or tight 2-column grids. CTAs must span full width for thumb reachability. Navigation moves to a bottom-anchored or full-screen hamburger menu.

---

## 3. SPACING SYSTEM (The Architectural Grid)

- **Container Width**: Max 1600px for content. Hero sections 100vw.
- **Grid System**: 12-column fluid grid for Desktop, 8-column Tablet, 4-column Mobile.
- **Whitespace Philosophy**: "Cinematic Spacing." If in doubt, add space. Elements must never feel crowded.
- **Padding/Margins (Desktop)**: 
  - Section Spacing: 120px to 160px (Vertical)
  - Element Spacing: 24px, 48px, 64px
- **Padding/Margins (Mobile)**: 
  - Section Spacing: 64px to 80px (Vertical)
  - Element Spacing: 16px, 24px, 32px

---

## 4. MOTION SYSTEM

- **Page Reveal**: Soft fade-in (1000ms, ease-out) to prevent jarring flashes.
- **Scroll Reveal**: Elements fade in and translate up (Y-axis 20px) slightly as they enter the viewport. Staggered reveals for product grids.
- **Hero Motion**: Subtle Ken Burns effect (extremely slow scale from 1.0 to 1.05 over 10 seconds) on background imagery.
- **Hover Motion**: Luxury speed. No snappy bounces. Transitions should take 300ms-500ms using a bezier curve (e.g., `cubic-bezier(0.25, 0.46, 0.45, 0.94)`). 
- **Glass Motion**: Blur and opacity transitions when glassmorphism elements are interacted with.

---

## 5. CONVERSION STRATEGY

- **Primary CTA**: "Book an Appointment" / "Shop the Collection" — High contrast, luxury styling (solid black or deep brand color, crisp white text).
- **Secondary CTA**: "Explore More" / "View Details" — Minimalist, underline on hover, or thin borders.
- **Purchase Journey**: Frictional steps are removed. The journey from Homepage to Product Page to Checkout must feel like a single continuous application, without jarring page reloads.

---

## 6. FUTURE SCALABILITY

This blueprint is designed for an eventual Headless CMS / Composable Commerce architecture:
- **Admin Panel**: Sections are strictly compartmentalized to be mapped directly to CMS blocks (e.g., Sanity or Strapi).
- **Dynamic Products**: Grids are designed to receive JSON payloads from MongoDB/Shopify/Commerce Layer.
- **AI Integration**: Placeholders for AI recommendation widgets are treated as native design elements, not bolted-on widgets.
- **Authentication/Wishlist**: The navigation architecture reserves space for user-state icons (Profile, Heart, Bag) that can reactively update without layout shifts.

---

## 7. HOMEPAGE ARCHITECTURE (SECTION BY SECTION)

### 1. Announcement Bar
1. **Purpose**: Global communication for high-priority, time-sensitive information.
2. **Business Goal**: Drive immediate urgency (e.g., "Free shipping on orders over ₹50,000" or "Festive Offers Live").
3. **User Goal**: Quickly ascertain current benefits or operational status.
4. **Psychology**: Reciprocity and Urgency.
5. **Visual Priority**: Lowest (Smallest font), but highest physical placement.
6. **Desktop Layout**: Centered text, 100% width, fixed at the top.
7. **Tablet Layout**: Same as desktop, reduced font size.
8. **Mobile Layout**: Text marquee if content is long, to save space.
9. **Recommended Height**: 40px - 48px.
10. **Spacing Rules**: 8px vertical padding.
11. **Typography Rules**: Uppercase, wide tracking (letter-spacing: 0.1em), 11px-12px size.
12. **Animation Strategy**: Optional cross-fade if multiple announcements exist.
13. **Interaction Behaviour**: Clickable if linked to a specific offer page.
14. **CTA Strategy**: Inline text link (e.g., "Shop Now ->").
15. **Performance Considerations**: Minimal DOM impact. Pure CSS.
16. **Accessibility Considerations**: ARIA live region if it updates dynamically. High contrast text.
17. **SEO Considerations**: Neutral; keep text relevant but not keyword-stuffed.
18. **Future Dynamic Integration**: Connected to a promotional CMS module.
19. **Future AI Integration**: AI-driven messaging based on user location (e.g., weather-based or regional festival triggers).
20. **Developer Notes**: Must collapse gracefully if closed by the user. Store state in `localStorage`.

### 2. Luxury Glass Navigation
1. **Purpose**: Primary wayfinding and brand anchor.
2. **Business Goal**: Route users to high-margin categories instantly.
3. **User Goal**: Navigate seamlessly; access cart, search, and profile.
4. **Psychology**: Security and Control. The glass effect feels modern and transparent.
5. **Visual Priority**: High (Persistent).
6. **Desktop Layout**: Logo centered, category links left, icons (Search, Account, Wishlist, Cart) right.
7. **Tablet Layout**: Logo centered, hamburger menu left, Cart right.
8. **Mobile Layout**: Same as tablet.
9. **Recommended Height**: 80px (shrinks to 60px on scroll).
10. **Spacing Rules**: 5% horizontal padding for breathing room.
11. **Typography Rules**: Clean sans-serif, 13px-14px, medium weight.
12. **Animation Strategy**: Header height shrinks and background blur increases on scroll.
13. **Interaction Behaviour**: Mega-menu dropdowns on hover with a 150ms delay to prevent accidental triggers.
14. **CTA Strategy**: "Book Appointment" button prominently placed on the right (desktop).
15. **Performance Considerations**: Backdrop-filter can be expensive; ensure hardware acceleration.
16. **Accessibility Considerations**: Full keyboard navigation support within mega-menus.
17. **SEO Considerations**: Semantic `<nav>` structure; absolute URL links for crawlers.
18. **Future Dynamic Integration**: Mega-menu populated dynamically via categories API.
19. **Future AI Integration**: Voice search integration in the search bar.
20. **Developer Notes**: Use `position: sticky`. Monitor scroll events with IntersectionObserver for performance.

### 3. Hero Section
1. **Purpose**: Create a breathtaking first impression. Establish the brand world.
2. **Business Goal**: Hook the user emotionally within 3 seconds.
3. **User Goal**: Feel the luxury and identify with the brand aesthetic.
4. **Psychology**: Aspiration and Status.
5. **Visual Priority**: Highest.
6. **Desktop Layout**: Full viewport height (100vh). Cinematic video or high-res image. Minimal text overlay at bottom-center or left-aligned.
7. **Tablet Layout**: 80vh to keep CTAs above the fold.
8. **Mobile Layout**: 85vh, portrait-optimized media.
9. **Recommended Height**: 100vh (Desktop), 85vh (Mobile).
10. **Spacing Rules**: Text block sits at 20% from the bottom, 10% from the left (if left-aligned).
11. **Typography Rules**: Elegant serif for the headline (H1), 64px+. Sans-serif for subtext.
12. **Animation Strategy**: Extremely slow zoom on media. Text fades in from below sequentially.
13. **Interaction Behaviour**: Swipe down to scroll indicator.
14. **CTA Strategy**: Primary solid button ("Discover the Collection").
15. **Performance Considerations**: LCP (Largest Contentful Paint) critical. Preload hero image. If video, use muted, auto-playing H.264/WebM with a poster image fallback.
16. **Accessibility Considerations**: Ensure adequate contrast ratio between text and background media.
17. **SEO Considerations**: Ensure H1 contains primary brand/location keyword (e.g., "Mira Jewellers - Premium Gold in Bengal").
18. **Future Dynamic Integration**: Hero campaign tied to date-based CMS scheduling.
19. **Future AI Integration**: AI swaps hero image based on user demographic or past browsing history.
20. **Developer Notes**: Use `fetchpriority="high"` on the image. Handle resize events for 100vh on mobile browsers (CSS `dvh` unit).

### 4. Featured Collections
1. **Purpose**: Showcase the breadth and craftsmanship of Mira's portfolio.
2. **Business Goal**: Drive traffic into specific product funnels.
3. **User Goal**: Discover what the brand offers beyond the hero banner.
4. **Psychology**: Choice architecture—presenting 3-4 distinct identities for the user to relate to.
5. **Visual Priority**: High.
6. **Desktop Layout**: Asymmetric masonry grid or a clean 3-column layout. High negative space.
7. **Tablet Layout**: Horizontal scroll slider (peek-a-boo edge).
8. **Mobile Layout**: Vertical stack with horizontal scrolling for sub-items.
9. **Recommended Height**: Auto-height based on grid, typically 800px+.
10. **Spacing Rules**: 160px top/bottom padding for the section. 40px gap between cards.
11. **Typography Rules**: Clean, modern H2. Minimal overlay text.
12. **Animation Strategy**: Image scales up by 3% inside its container on hover.
13. **Interaction Behaviour**: Cursor changes to a "View" or custom arrow on hover.
14. **CTA Strategy**: Entire card is clickable; secondary text CTA ("Explore ->").
15. **Performance Considerations**: Lazy load all images (`loading="lazy"`). Use WebP format.
16. **Accessibility Considerations**: `aria-label` on cards to describe the collection.
17. **SEO Considerations**: Descriptive alt text for collection imagery.
18. **Future Dynamic Integration**: Driven by 'Featured' boolean in the product database.
19. **Future AI Integration**: Sorting collections based on user's predicted affinity.
20. **Developer Notes**: Use CSS Grid for the desktop layout to ensure perfect alignment without JavaScript math.

### 5. Wedding Collection
1. **Purpose**: Highlight the highest-margin, highest-emotion product category.
2. **Business Goal**: Capture the lucrative bridal market in Bengal.
3. **User Goal**: Find perfect, culturally relevant bridal jewellery.
4. **Psychology**: Tradition, Heritage, and Eternal Love.
5. **Visual Priority**: Very High.
6. **Desktop Layout**: Split-screen design. 50% lifestyle video/image of a bride, 50% curated product carousel.
7. **Tablet Layout**: Stacked: Image on top, carousel below.
8. **Mobile Layout**: Stacked, image height 400px, tight carousel below.
9. **Recommended Height**: ~700px (Desktop).
10. **Spacing Rules**: Flush to edges for the lifestyle image. Deep padding for the product side.
11. **Typography Rules**: Regal serif typography, evoking tradition.
12. **Animation Strategy**: Parallax effect on the lifestyle image on scroll.
13. **Interaction Behaviour**: Drag to scroll product carousel.
14. **CTA Strategy**: "Plan Your Trousseau" / "Book Bridal Consultation".
15. **Performance Considerations**: Lazy load carousel items beyond the first two.
16. **Accessibility Considerations**: Ensure carousel controls are tab-navigable.
17. **SEO Considerations**: Keyword-rich text (e.g., "Bengali Bridal Jewellery").
18. **Future Dynamic Integration**: Pull top-selling bridal SKUs automatically.
19. **Future AI Integration**: AR try-on link for bridal necklaces directly from this section.
20. **Developer Notes**: Utilize CSS Scroll Snap for the carousel for native feeling performance.

### 6. Best Sellers
1. **Purpose**: Provide social proof and quick paths to purchase.
2. **Business Goal**: Increase volume sales of popular, accessible items.
3. **User Goal**: See what is popular and trending.
4. **Psychology**: Social Proof / Bandwagon Effect.
5. **Visual Priority**: Medium.
6. **Desktop Layout**: 4-column strict grid. Minimalist product cards (white background).
7. **Tablet Layout**: 3-column or 2-column grid.
8. **Mobile Layout**: 2-column grid (essential for e-commerce on mobile).
9. **Recommended Height**: Auto based on 1 row or 2 rows of products.
10. **Spacing Rules**: 16px gap between cards on mobile, 32px on desktop.
11. **Typography Rules**: Utilitarian. Product Name (Sans, bold), Price (Serif or light Sans).
12. **Animation Strategy**: Secondary image appears on hover (model wearing the item).
13. **Interaction Behaviour**: Quick add-to-wishlist (heart icon) interaction on hover.
14. **CTA Strategy**: "Add to Bag" appears on hover, or keep it clean and let the product page handle the add.
15. **Performance Considerations**: Standardize image aspect ratios (e.g., 4:5) to prevent layout shifts.
16. **Accessibility Considerations**: Provide semantic price structures (`<del>` for old prices).
17. **SEO Considerations**: Direct internal links to top product pages pass high PageRank.
18. **Future Dynamic Integration**: Auto-populated by sorting algorithm (Sales count > 30 days).
19. **Future AI Integration**: Replace "Best Sellers" with "Recommended for You" for returning visitors.
20. **Developer Notes**: Use `aspect-ratio` CSS property to reserve space for images before they load.

### 7. Shop by Category
1. **Purpose**: Direct navigation utility.
2. **Business Goal**: Allow users with specific intent to find their category instantly.
3. **User Goal**: I need a ring, where do I click?
4. **Psychology**: Categorization and Cognitive Ease.
5. **Visual Priority**: Medium.
6. **Desktop Layout**: Horizontal row of circular or subtle square thumbnails with text below.
7. **Tablet Layout**: Wrapping flexbox.
8. **Mobile Layout**: Horizontal scrollable list (app-style).
9. **Recommended Height**: ~250px.
10. **Spacing Rules**: Tight clustering.
11. **Typography Rules**: 14px, centered, highly legible.
12. **Animation Strategy**: Scale icon slightly on hover.
13. **Interaction Behaviour**: Instant visual feedback on touch.
14. **CTA Strategy**: No explicit button, the category name is the CTA.
15. **Performance Considerations**: Extremely lightweight section. Use SVGs or highly compressed WebP for thumbnails.
16. **Accessibility Considerations**: Ensure touch targets are at least 48x48px on mobile.
17. **SEO Considerations**: Great place to inject category keywords.
18. **Future Dynamic Integration**: CMS-driven category order.
19. **Future AI Integration**: Reorder categories based on user's gender/preference prediction.
20. **Developer Notes**: Disable scrollbars in CSS for the mobile scroll area (`::-webkit-scrollbar { display: none; }`).

### 8. Gold Purity & Trust
1. **Purpose**: Address the biggest objection in Indian jewellery buying—purity.
2. **Business Goal**: Establish unshakeable trust and brand authority.
3. **User Goal**: Be reassured that their investment is safe.
4. **Psychology**: Risk Aversion and Authority.
5. **Visual Priority**: High (Crucial for conversion).
6. **Desktop Layout**: 3-column icon-text block centered in a deeply colored or soft-textured section.
7. **Tablet Layout**: 3-column.
8. **Mobile Layout**: Vertical stack of 3 points.
9. **Recommended Height**: ~400px.
10. **Spacing Rules**: Generous padding (120px top/bottom).
11. **Typography Rules**: H3 headers, supportive paragraph text.
12. **Animation Strategy**: Staggered fade-up of trust badges as user scrolls into view.
13. **Interaction Behaviour**: Static, read-only.
14. **CTA Strategy**: "Read our Transparency Guarantee" (Subtle text link).
15. **Performance Considerations**: Use inline SVGs for trust badges (Hallmark, ISO, etc.).
16. **Accessibility Considerations**: `alt` tags on badges like "BIS Hallmark Certified".
17. **SEO Considerations**: Text addressing "certified pure gold" helps long-tail queries.
18. **Future Dynamic Integration**: Static section, minimal dynamic needs.
19. **Future AI Integration**: N/A.
20. **Developer Notes**: Build this as a reusable React/Web component to inject on checkout pages as well.

### 9. Why Mira Jewellers
1. **Purpose**: Brand storytelling and differentiation.
2. **Business Goal**: Build brand equity beyond just transactions.
3. **User Goal**: Connect with the ethos of the brand.
4. **Psychology**: Affiliation and Identity.
5. **Visual Priority**: Medium.
6. **Desktop Layout**: Alternating Image/Text blocks (Z-pattern) or a beautiful editorial layout.
7. **Tablet Layout**: Z-pattern transitions to stacked blocks.
8. **Mobile Layout**: Stacked (Image, Text, Image, Text).
9. **Recommended Height**: ~800px.
10. **Spacing Rules**: 50/50 split with heavy padding on the text side.
11. **Typography Rules**: Storytelling typography; slightly larger body text (18px) with elevated line-height (1.6).
12. **Animation Strategy**: Smooth parallax scrolling on images.
13. **Interaction Behaviour**: Reading focused.
14. **CTA Strategy**: "Our Heritage".
15. **Performance Considerations**: Optimize images; ensure the text renders before the image loads.
16. **Accessibility Considerations**: High readability standards.
17. **SEO Considerations**: Brand history, legacy, and craftsmanship keywords.
18. **Future Dynamic Integration**: Connected to a headless CMS 'About' snippet.
19. **Future AI Integration**: N/A.
20. **Developer Notes**: Use CSS `object-fit: cover` to ensure images maintain their aspect ratio beautifully within the grid.

### 10. AI Jewellery Finder Placeholder
1. **Purpose**: Innovation showcase. A guided shopping experience.
2. **Business Goal**: Increase conversion by holding the user's hand through the catalog.
3. **User Goal**: "Help me find a gift for my wife under ₹1 Lakh."
4. **Psychology**: Personalization and Paradox of Choice (reducing overwhelm).
5. **Visual Priority**: High.
6. **Desktop Layout**: Full-width interactive panel. Sleek, dark mode or glassmorphic aesthetic to feel "tech-forward".
7. **Tablet Layout**: Full width.
8. **Mobile Layout**: Full width, card-based interface.
9. **Recommended Height**: ~500px.
10. **Spacing Rules**: Distinct visual separation from rest of page (e.g., dark background).
11. **Typography Rules**: Modern, perhaps a monospace accent font to hint at algorithms.
12. **Animation Strategy**: Pulse animation on the start button; typing effect for the AI prompt.
13. **Interaction Behaviour**: Conversational UI or a wizard (Step 1, Step 2).
14. **CTA Strategy**: "Start the Finder" / "Ask Mira AI".
15. **Performance Considerations**: Load heavy AI logic only on interaction (code splitting).
16. **Accessibility Considerations**: Ensure screen readers can interpret the chat/wizard flow.
17. **SEO Considerations**: N/A (often not crawlable if dynamic).
18. **Future Dynamic Integration**: Plugs into vector database / LLM for semantic product search.
19. **Future AI Integration**: Core component. Will utilize natural language processing for product filtering.
20. **Developer Notes**: Build a placeholder skeleton screen. When implementing, use WebSockets or React Suspense for smooth conversational loading.

### 11. Live Gold Price Widget
1. **Purpose**: Practical utility for investors and buyers.
2. **Business Goal**: Make the homepage a daily destination for users checking rates.
3. **User Goal**: Know the current 22k and 24k gold rates before buying.
4. **Psychology**: Transparency and Utility.
5. **Visual Priority**: Low-Medium (Utility).
6. **Desktop Layout**: Sleek, ticker-style bar or a clean card embedded in the flow.
7. **Tablet Layout**: Condensed card.
8. **Mobile Layout**: Fixed near the footer or a compact card.
9. **Recommended Height**: 80px (if bar), 200px (if card).
10. **Spacing Rules**: Minimalist.
11. **Typography Rules**: Monospace or tabular numerals for numbers to prevent jitter.
12. **Animation Strategy**: Subtle green/red pulse indicating price up/down.
13. **Interaction Behaviour**: None, pure information.
14. **CTA Strategy**: None required.
15. **Performance Considerations**: Fetch asynchronously after page load so it doesn't block rendering.
16. **Accessibility Considerations**: `aria-live="polite"` so screen readers announce price updates if it changes dynamically.
17. **SEO Considerations**: "Today's Gold Price in [City]" is a massive SEO driver.
18. **Future Dynamic Integration**: Hooked to a live commodity API or manual admin override.
19. **Future AI Integration**: Price trend prediction graph.
20. **Developer Notes**: Cache the API response server-side (Redis) to prevent hitting rate limits on the external API.

### 12. Owner Section (Kajal Dutta)
1. **Purpose**: Humanize the brand. Add personal trust.
2. **Business Goal**: Differentiate from faceless corporate brands.
3. **User Goal**: Know who stands behind the product.
4. **Psychology**: Authority, Trust, and the "Halo Effect".
5. **Visual Priority**: Medium.
6. **Desktop Layout**: Elegant portrait photo left, quote and signature right.
7. **Tablet Layout**: Portrait top, text bottom.
8. **Mobile Layout**: Stacked.
9. **Recommended Height**: ~500px.
10. **Spacing Rules**: Wide margins to feel like an editorial magazine spread.
11. **Typography Rules**: Italicized serif for the quote to feel handwritten/personal.
12. **Animation Strategy**: Reveal on scroll.
13. **Interaction Behaviour**: Static.
14. **CTA Strategy**: "Read Kajal's Story".
15. **Performance Considerations**: Standard image optimization.
16. **Accessibility Considerations**: Alt text for portrait.
17. **SEO Considerations**: Name keywords.
18. **Future Dynamic Integration**: Can be updated via CMS.
19. **Future AI Integration**: N/A.
20. **Developer Notes**: Use a high-quality PNG with a transparent background for the portrait, overlaying a subtle brand pattern.

### 13. Customer Testimonials
1. **Purpose**: Social proof and validation.
2. **Business Goal**: Assure hesitant buyers.
3. **User Goal**: See real people who are happy with their purchase.
4. **Psychology**: Consensus / Peer validation.
5. **Visual Priority**: Medium.
6. **Desktop Layout**: 3-card carousel or grid.
7. **Tablet Layout**: 2-card carousel.
8. **Mobile Layout**: 1-card carousel.
9. **Recommended Height**: ~400px.
10. **Spacing Rules**: Comfortable padding within cards.
11. **Typography Rules**: Quotation marks stylized as background graphics. Legible body text.
12. **Animation Strategy**: Auto-play carousel (slow).
13. **Interaction Behaviour**: Swipe/Drag to view more.
14. **CTA Strategy**: None, purely informational.
15. **Performance Considerations**: Lightweight slider library (e.g., Swiper.js) or CSS scroll-snap.
16. **Accessibility Considerations**: Pause-on-hover functionality for the auto-play carousel.
17. **SEO Considerations**: Include schema markup for Reviews/Ratings.
18. **Future Dynamic Integration**: Pull from Google Reviews API or Trustpilot API.
19. **Future AI Integration**: AI sentiment analysis to auto-curate the best recent reviews.
20. **Developer Notes**: Implement JSON-LD structured data for these reviews to get rich snippets in Google.

### 14. Instagram Gallery
1. **Purpose**: Show lifestyle context and keep the site fresh.
2. **Business Goal**: Grow social following and show User Generated Content (UGC).
3. **User Goal**: Be inspired by how others wear the jewellery.
4. **Psychology**: FOMO and Aspiration.
5. **Visual Priority**: Medium.
6. **Desktop Layout**: Edge-to-edge 5 or 6 image grid. No gaps.
7. **Tablet Layout**: 4 image grid.
8. **Mobile Layout**: 2x2 grid.
9. **Recommended Height**: ~300px - 400px.
10. **Spacing Rules**: 0px padding between images for a modern, flush look.
11. **Typography Rules**: "@mirajewellers" handle prominently above.
12. **Animation Strategy**: Instagram icon overlay appears on hover.
13. **Interaction Behaviour**: Opens Instagram link in new tab, or opens a shoppable modal.
14. **CTA Strategy**: "Follow Us".
15. **Performance Considerations**: Instagram APIs can be slow. Cache the images on your own server/CDN.
16. **Accessibility Considerations**: Ensure links indicate they open in a new tab.
17. **SEO Considerations**: N/A.
18. **Future Dynamic Integration**: Auto-sync with Instagram Graph API.
19. **Future AI Integration**: Auto-tag products in images using computer vision.
20. **Developer Notes**: Run a CRON job to fetch Instagram posts daily; do not fetch on client-load.

### 15. Appointment Booking
1. **Purpose**: Drive high-ticket sales (Bridal, Custom designs) via consultation.
2. **Business Goal**: Generate qualified offline/virtual leads.
3. **User Goal**: Get VIP treatment and personal assistance.
4. **Psychology**: Exclusivity and Commitment.
5. **Visual Priority**: High.
6. **Desktop Layout**: Immersive banner with a clean, 3-field inline form (Name, Date, Button).
7. **Tablet Layout**: Stacked form.
8. **Mobile Layout**: Stacked form, full-width button.
9. **Recommended Height**: ~350px.
10. **Spacing Rules**: Centered in a wide container.
11. **Typography Rules**: Inviting, hospitable language ("Experience our bespoke service").
12. **Animation Strategy**: Form fields elegantly underline on focus.
13. **Interaction Behaviour**: Smooth calendar popup for date selection.
14. **CTA Strategy**: "Book VIP Consultation" (Primary Button).
15. **Performance Considerations**: Lightweight datepicker library.
16. **Accessibility Considerations**: Form labels must be explicit.
17. **SEO Considerations**: N/A.
18. **Future Dynamic Integration**: Hooks into a CRM (Salesforce/HubSpot) or Calendly API.
19. **Future AI Integration**: AI agent pre-screens the booking via a quick chat before confirming.
20. **Developer Notes**: Ensure mobile numeric keypad triggers for phone number inputs.

### 16. WhatsApp CTA
1. **Purpose**: Provide the lowest-friction communication channel.
2. **Business Goal**: Capture immediate queries and close sales conversationally.
3. **User Goal**: Ask a quick question without filling out a form.
4. **Psychology**: Instant Gratification and Familiarity.
5. **Visual Priority**: Persistent (Floating) or distinct section.
6. **Desktop Layout**: Floating icon bottom-right, or a banner block.
7. **Tablet Layout**: Floating icon.
8. **Mobile Layout**: Highly visible floating button (thumb zone).
9. **Recommended Height**: N/A (floating) or 200px (banner).
10. **Spacing Rules**: Keep clear of other UI elements (like scroll-to-top).
11. **Typography Rules**: "Chat with an Expert".
12. **Animation Strategy**: Subtle bounce every 30 seconds to remind user it's there.
13. **Interaction Behaviour**: Deep links to `wa.me` API.
14. **CTA Strategy**: "Chat Now" (WhatsApp green color used as an accent).
15. **Performance Considerations**: None.
16. **Accessibility Considerations**: Aria label "Chat with us on WhatsApp".
17. **SEO Considerations**: N/A.
18. **Future Dynamic Integration**: Route to different numbers based on department selection.
19. **Future AI Integration**: Connect to an AI WhatsApp chatbot (like Twilio/OpenAI) for 24/7 instant replies.
20. **Developer Notes**: Use `target="_blank"` and `rel="noopener noreferrer"`. On mobile, ensure it opens the native app seamlessly.

### 17. Store Location + Google Map
1. **Purpose**: Drive offline footfall (Omnichannel strategy).
2. **Business Goal**: Convert local online traffic into physical store visits.
3. **User Goal**: Find the store, check timings, get directions.
4. **Psychology**: Physical reality builds digital trust.
5. **Visual Priority**: Medium.
6. **Desktop Layout**: 50% stylized Map (custom colors to match brand), 50% address/timing details.
7. **Tablet Layout**: Stacked.
8. **Mobile Layout**: Stacked with a highly prominent "Get Directions" button.
9. **Recommended Height**: ~500px.
10. **Spacing Rules**: Flush map, padded text block.
11. **Typography Rules**: Clear, utilitarian formatting for hours and address.
12. **Animation Strategy**: Map loads interactively.
13. **Interaction Behaviour**: Pinch-to-zoom on map (disabled by default on scroll to prevent trapping the user).
14. **CTA Strategy**: "Get Directions" (links to Google Maps app).
15. **Performance Considerations**: Load Google Maps API iframe lazily to save massive JS payload.
16. **Accessibility Considerations**: Text alternative for the map.
17. **SEO Considerations**: Local SEO goldmine. Embed Name, Address, Phone (NAP) exactly as it appears on Google Business Profile.
18. **Future Dynamic Integration**: Store locator for multiple future branches.
19. **Future AI Integration**: N/A.
20. **Developer Notes**: Use static map images for initial load, swap to interactive map only when clicked/tapped, to drastically improve page speed.

### 18. FAQ
1. **Purpose**: Overcome final purchasing objections.
2. **Business Goal**: Reduce customer support load.
3. **User Goal**: Get answers about returns, exchanges, and purity.
4. **Psychology**: Reassurance and Transparency.
5. **Visual Priority**: Low-Medium.
6. **Desktop Layout**: Clean accordion list. Centered.
7. **Tablet Layout**: Accordion.
8. **Mobile Layout**: Accordion.
9. **Recommended Height**: Auto.
10. **Spacing Rules**: 24px spacing between questions.
11. **Typography Rules**: Bold questions, readable answers.
12. **Animation Strategy**: Smooth slide-down (height interpolation) for answers.
13. **Interaction Behaviour**: Click to expand. One opens, others close.
14. **CTA Strategy**: None.
15. **Performance Considerations**: Use CSS grid `1fr` to `0fr` trick for performant accordion animation without JS height calculations.
16. **Accessibility Considerations**: Use `<details>` and `<summary>` HTML tags for native accessibility.
17. **SEO Considerations**: Implement FAQPage Schema markup to capture "People Also Ask" snippets on Google.
18. **Future Dynamic Integration**: CMS driven Q&A.
19. **Future AI Integration**: AI generates dynamic FAQs based on what the user was browsing.
20. **Developer Notes**: Keep DOM structure simple.

### 19. Newsletter
1. **Purpose**: Capture top-of-funnel leads.
2. **Business Goal**: Build a 1st-party data list for email/SMS marketing.
3. **User Goal**: Get exclusive offers or updates.
4. **Psychology**: Exclusivity and Reciprocity (Offer 5% off for signing up).
5. **Visual Priority**: Medium.
6. **Desktop Layout**: Elegant minimal form block in the pre-footer area.
7. **Tablet Layout**: Centered block.
8. **Mobile Layout**: Full width form.
9. **Recommended Height**: ~250px.
10. **Spacing Rules**: 80px top/bottom padding.
11. **Typography Rules**: H3 "Join the Inner Circle".
12. **Animation Strategy**: Success state checkmark animation.
13. **Interaction Behaviour**: Inline success message without page reload.
14. **CTA Strategy**: "Subscribe" (Submit button).
15. **Performance Considerations**: Lightweight form.
16. **Accessibility Considerations**: Input must have an associated `<label>` (can be visually hidden).
17. **SEO Considerations**: N/A.
18. **Future Dynamic Integration**: Direct integration with Klaviyo or Mailchimp APIs.
19. **Future AI Integration**: N/A.
20. **Developer Notes**: Prevent default form submission; use fetch API to submit data seamlessly.

### 20. Luxury Footer
1. **Purpose**: The anchor of the website. Wayfinding and legal trust.
2. **Business Goal**: Provide comprehensive links without cluttering the main navigation.
3. **User Goal**: Find policies, contact info, or obscure links.
4. **Psychology**: Completeness and Corporate Solidity.
5. **Visual Priority**: Low, but high importance.
6. **Desktop Layout**: 4 to 5 column grid (Brand Logo, Shop, Support, Legal, Social).
7. **Tablet Layout**: 2x2 grid.
8. **Mobile Layout**: Vertical stack with accordion links to save space.
9. **Recommended Height**: ~400px.
10. **Spacing Rules**: Dense text, but generous column spacing.
11. **Typography Rules**: Small size (12px - 14px), muted colors (e.g., grey on dark background).
12. **Animation Strategy**: Link hover underlines.
13. **Interaction Behaviour**: Standard links.
14. **CTA Strategy**: N/A.
15. **Performance Considerations**: Load payment icons as a single SVG sprite.
16. **Accessibility Considerations**: High contrast ratio for small text.
17. **SEO Considerations**: Internal linking structure finalized here.
18. **Future Dynamic Integration**: CMS managed footer menus.
19. **Future AI Integration**: N/A.
20. **Developer Notes**: Semantic `<footer>` tag. Ensure copyright year is dynamic `new Date().getFullYear()`.

---

## DEVELOPER HANDOFF CHECKLIST
- [ ] Implement layout using fluid CSS Grid/Flexbox.
- [ ] Enforce max-width wrappers (1600px).
- [ ] Setup IntersectionObserver for scroll animations.
- [ ] Configure lazy loading for images below the fold.
- [ ] Ensure all hover states meet the 300ms bezier curve timing.
- [ ] Audit Mobile viewport height (`dvh`) for Hero section.
- [ ] Implement Schema.org JSON-LD for LocalBusiness and FAQPage.

***End of Blueprint***
