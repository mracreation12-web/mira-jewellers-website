# 👑 MIRA JEWELLERS
# Master Design System & Product Blueprint v1.0

**Status:** Approved for Implementation  
**Classification:** Confidential Enterprise Document  
**Target:** Web / Mobile Web / App / Admin Architecture  
**Brand Affiliation:** Mira Jewellers  

---

## 📖 TABLE OF CONTENTS

1. [Executive Summary & Brand Architecture](#1-executive-summary--brand-architecture)
2. [Design Philosophy & Core Aesthetics](#2-design-philosophy--core-aesthetics)
3. [Global Color System (Day & Night Modes)](#3-global-color-system-day--night-modes)
4. [Typography Architecture](#4-typography-architecture)
5. [Grid & Spacing System](#5-grid--spacing-system)
6. [Design Tokens Dictionary](#6-design-tokens-dictionary)
7. [Comprehensive Component Library](#7-comprehensive-component-library)
8. [Iconography & Asset Guidelines](#8-iconography--asset-guidelines)
9. [Motion Design & Interaction Guidelines](#9-motion-design--interaction-guidelines)
10. [Photography & Imagery Direction](#10-photography--imagery-direction)
11. [Complete Page Architecture Blueprint](#11-complete-page-architecture-blueprint)
12. [Owner Profile Showcase Specifications](#12-owner-profile-showcase-specifications)
13. [E-Commerce Feature Specifications](#13-e-commerce-feature-specifications)
14. [Admin Panel Architecture](#14-admin-panel-architecture)
15. [Future AI Innovations Roadmap](#15-future-ai-innovations-roadmap)
16. [Omnichannel Communication Integration](#16-omnichannel-communication-integration)
17. [SEO & Discoverability Blueprint](#17-seo--discoverability-blueprint)
18. [Database Schema Architecture](#18-database-schema-architecture)
19. [Technology Stack Roadmap](#19-technology-stack-roadmap)

---

## 1. EXECUTIVE SUMMARY & BRAND ARCHITECTURE

### 1.1 Brand Vision
**Mira Jewellers** is designed to be the apex of luxury jewellery e-commerce in India, starting from its roots in West Bengal. The platform must immediately evoke feelings of absolute trust, generational wealth, modern elegance, and technological superiority. 

### 1.2 Target Audience Matrix

| Segment | Primary Need | Digital Behavior | Aesthetic Preference |
| :--- | :--- | :--- | :--- |
| **Women (25-55)** | Aesthetics, Trends, Prestige | High Mobile Usage, Social Media driven | Elegant, Detailed, Visual-first |
| **Men (28-60)** | Gifting, Investment, Status | Desktop/Tablet, Fast Checkout | Minimal, Clear Specs, Fast |
| **Couples/Wedding** | High-Value Purchases, Trust | Shared Browsing, Deep Research | Romantic, Premium, Heritage |
| **Investors** | Pure Gold/Silver, ROI | Price Tracking, Analytics | Data-heavy, Real-time |

### 1.3 Regional Strategy & Expansion
- **Phase 1: West Bengal Dominance** - Localized SEO, regional festival themes (Durga Puja, Poila Baisakh).
- **Phase 2: Pan India Expansion** - Multi-language support, regional sizing nuances, nationwide secure shipping integrations.

### 1.4 Brand Positioning & Reference Archetypes
The brand sits at the intersection of traditional jewellery heritage and modern luxury tech.
- **Tanishq / Senco Gold:** For absolute regional trust and understanding of the Indian consumer.
- **Cartier / Rolex:** For timeless elegance, heavy contrast, and the feeling of buying a legacy.
- **Apple / Tesla:** For UI/UX simplicity, frictionless flows, and cutting-edge performance.
- **Louis Vuitton:** For premium packaging aesthetics applied to digital cards and components.

---

## 2. DESIGN PHILOSOPHY & CORE AESTHETICS

### 2.1 The "Invisible Interface" Principle
The UI must never compete with the jewellery. The interface acts as a velvet display tray—it exists solely to elevate the product. No visual clutter.

### 2.2 Core Aesthetics
- **Premium & Luxury:** Heavy use of negative space. Strategic use of metallic gradients over matte backgrounds.
- **Minimal & Clean:** No unnecessary borders. We use shadow and elevation to define hierarchy.
- **Very Smooth:** 60fps animations. Apple-level spacing calculations (multiples of 8).

---

## 3. GLOBAL COLOR SYSTEM (DAY & NIGHT MODES)

The application supports true adaptive theming. We do not use pure black (`#000000`) or pure white (`#FFFFFF`) to avoid eye strain.

### 3.1 Day Mode Palette (Light & Elegant)
Evokes a brightly lit, high-end jewellery showroom.

| Role | Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary** | Luxury Gold | `#D4AF37` | Primary CTA, Highlighted text, Active icons |
| **Secondary** | Champagne | `#F7E7CE` | Secondary buttons, subtle highlights |
| **Background** | Pearl White | `#FDFCF0` | Main application background |
| **Surface/Cards** | Cream | `#FFFDD0` | Product cards, drop-downs |
| **Text Primary** | Elegant Black | `#1A1A1A` | Headings, primary body text |
| **Text Sec.** | Warm Gray | `#707070` | Subtitles, disabled states |

### 3.2 Night Mode Palette (Dark & Dramatic)
Evokes viewing diamonds under a spotlight on black velvet.

| Role | Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary** | Diamond White | `#F8F9FA` | Primary CTA text, key highlights |
| **Secondary** | Silver | `#C0C0C0` | Secondary icons, borders |
| **Background** | Luxury Black | `#0A0A0A` | Main application background |
| **Surface/Cards** | Dark Graphite | `#181818` | Product cards, modals |
| **Text Primary** | Pearl White | `#EAEAEA` | Headings, readable text |
| **Text Sec.** | Deep Navy | `#1A202C` | Deep subtle shadows |

### 3.3 System Colors (Both Modes)
- **Success:** `#2D6A4F` (Emerald)
- **Error:** `#9B2226` (Ruby)
- **Warning:** `#CA6702` (Topaz)

### 3.4 Advanced Visual Treatments
- **Glassmorphism Rules:** Blur at `12px` or `24px` with a `0.15` opacity white/black overlay for floating navbars and modals.
- **Shadow Rules:** Soft, diffused shadows. No harsh lines. Example: `box-shadow: 0 10px 40px -10px rgba(212, 175, 55, 0.15);`

---

## 4. TYPOGRAPHY ARCHITECTURE

Fonts must evoke heritage but read perfectly on modern Retina/OLED displays.

### 4.1 Font Families
- **Heading Font:** `Playfair Display` (Serif) - Represents luxury, heritage, and elegance.
- **Body Font:** `Inter` or `Outfit` (Sans-Serif) - Represents modern tech, readability, and clean lines.

### 4.2 Typographic Scale (Desktop/Mobile)
| Token | Font Family | Weight | Size (Desktop) | Size (Mobile) | Line Height |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `h1` | Playfair | 600 | 64px | 40px | 1.1 |
| `h2` | Playfair | 500 | 48px | 32px | 1.2 |
| `h3` | Playfair | 500 | 32px | 24px | 1.3 |
| `h4` | Inter | 400 | 24px | 20px | 1.4 |
| `p-large`| Inter | 300 | 18px | 16px | 1.6 |
| `p-base` | Inter | 400 | 16px | 14px | 1.5 |
| `label` | Inter | 500 | 12px | 12px | 1.0 (Caps)|

*Letter Spacing Rules:* Headings have tight tracking (`-1%`). All-caps labels have loose tracking (`+4%`).

---

## 5. GRID & SPACING SYSTEM

"Apple-level spacing" relies on mathematical consistency. We use an 8pt grid system.

### 5.1 Spacing Scale
| Token | Value (px) | Application |
| :--- | :--- | :--- |
| `space-1` | 4px | Micro UI elements, icon adjustments |
| `space-2` | 8px | Between text and input, small padding |
| `space-3` | 12px | List item spacing |
| `space-4` | 16px | Standard padding (buttons, cards) |
| `space-6` | 24px | Mobile container margins |
| `space-8` | 32px | Between related components |
| `space-12`| 48px | Desktop container margins |
| `space-16`| 64px | Section spacing |
| `space-24`| 96px | Major page section breaks |

### 5.2 Responsive Grid Architecture
- **Desktop (1440px+):** 12 Columns, 24px Gutter, 96px Margins, Max Width 1280px.
- **Tablet (768px - 1024px):** 8 Columns, 16px Gutter, 48px Margins.
- **Mobile (320px - 430px):** 4 Columns, 16px Gutter, 24px Margins.

---

## 6. DESIGN TOKENS DICTIONARY

A master blueprint for CSS Variables / Tailwind Config mapping.

```css
:root {
  /* Colors */
  --mira-color-primary: #D4AF37;
  --mira-color-secondary: #F7E7CE;
  --mira-color-bg-day: #FDFCF0;
  --mira-color-bg-night: #0A0A0A;
  
  /* Radius */
  --mira-radius-sm: 4px;
  --mira-radius-md: 8px; /* Standard button */
  --mira-radius-lg: 16px; /* Cards */
  --mira-radius-pill: 999px;
  
  /* Shadow Elevation */
  --mira-shadow-1: 0 4px 12px rgba(0, 0, 0, 0.05);
  --mira-shadow-2: 0 8px 24px rgba(0, 0, 0, 0.08);
  --mira-shadow-floating: 0 20px 40px rgba(0, 0, 0, 0.12);
  
  /* Animation Timing */
  --mira-transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --mira-transition-smooth: 400ms cubic-bezier(0.25, 1, 0.5, 1); /* Apple-like */
  --mira-transition-luxury: 800ms cubic-bezier(0.22, 1, 0.36, 1); /* High-end reveals */
}
```

---

## 7. COMPREHENSIVE COMPONENT LIBRARY

Every component must feel expensive.

### 7.1 Navigation (Navbar & Mega Menu)
- **State:** Transparent on top, glassmorphism blur on scroll.
- **Architecture:** 
  - Top Bar: Live Gold Rate, Support Call, Currency.
  - Main Bar: Logo (Center), Links (Left), Search/Wishlist/Cart (Right).
- **Mega Menu:** Triggers on hover. Full width. Left side features category links. Right side features a high-res lifestyle image with a "Collection Spotlight".

### 7.2 Product Cards
- **Visuals:** 4:5 Aspect Ratio (Portrait for jewellery). High-res WebP.
- **Interaction:** On hover, image scales `1.03x` smoothly. Second image reveals. A subtle gold outline appears.
- **Data:** Title, Carat weight, Price (with subtle crossed-out MSRP), "Add to Cart" ghost button appearing on hover.

### 7.3 Buttons & CTA
- **Primary:** Solid Gold background, Elegant Black text. Hover: Slight lift, glow effect.
- **Secondary:** Transparent background, Gold border.
- **Ghost:** No border, Gold text. Underline expands on hover.

### 7.4 Floating Actions
- **WhatsApp Button:** Fixed bottom-right. Minimal rounded icon. Breathes (scales 1.0 to 1.05) every 5 seconds to draw attention subtly.

### 7.5 Loaders & Skeletons
- **Loader:** Minimal SVG of a diamond forming or a thin gold ring spinning elegantly. No standard spinners.
- **Skeletons:** Shimmering effect using the Champagne to Pearl gradient for Day mode.

---

## 8. ICONOGRAPHY & ASSET GUIDELINES

- **Style:** Minimal, 1.5px stroke, rounded caps and corners.
- **Concept:** Icons should not look like standard web icons; they should look engraved.
- **Imagery:** Pure focus on product. Macro shots of diamonds showing facets. Warm studio lighting for gold. Skin tones must look hyper-realistic and rich.

---

## 9. MOTION DESIGN & INTERACTION GUIDELINES

All motion is powered by GSAP for buttery smooth rendering.

- **Page Reveal:** Fade in and slide up `20px` over `800ms` using `Power4.easeOut`.
- **Smooth Scroll:** Lenis or Locomotive scroll integration for fluid inertia.
- **Parallax:** Hero images move at 0.5x scroll speed.
- **Luxury Gold Shine:** A CSS sweep gradient that flashes across the primary button every 15 seconds.
- **Glass Hover:** Cards receive a localized light reflection based on mouse position (Mouse tracking radial gradient).

---

## 10. PHOTOGRAPHY & IMAGERY DIRECTION

- **Lighting:** Chiaroscuro style. Deep shadows, high-contrast highlights on the metals.
- **Models:** Diverse Indian skin tones to showcase gold beautifully. Natural makeup, focus on the neck, ears, and hands.
- **Wedding Content:** Cinematic, warm tones, capturing the emotion, not just the jewelry.

---

## 11. COMPLETE PAGE ARCHITECTURE BLUEPRINT

### 11.1 Landing Page Flow
1. **Hero Video/Slider:** Autoplay cinematic video of jewelry on models. Magnetic text overlay.
2. **Category Rings:** Circular images (Rings, Necklaces, Bangles) with scroll-snap.
3. **Featured Collection:** Split screen - Left: Philosophy text, Right: Scrolling product list.
4. **Live Gold Rate Bar:** Ticker showing 22K/24K rates.
5. **The Owner's Vision:** Elegant quote with signature.
6. **Bestsellers Grid:** 4-column product grid.
7. **Trust Badges:** BIS Hallmark, Insured Shipping, Lifetime Exchange (Minimal icons).
8. **Footer:** Multi-column deep links.

### 11.2 Product Listing Page (PLP)
- Left sidebar for deep filtering (Price, Metal, Carat, Occasion).
- Infinite scroll with skeleton loaders.

### 11.3 Product Detail Page (PDP)
- **Top:** Split layout. Left: Sticky image gallery (Apple style). Right: Scrolling details.
- **Details:** Name, SKU, Price, EMI options.
- **Customization:** Dropdown for Ring Size, Metal Purity (14K, 18K, 22K), Diamond Quality (SI, VVS).
- **Accordions:** Product Details, Shipping Information, Return Policy.

### 11.4 Cart & Checkout
- **Cart:** Slide-out drawer from the right. Clean list, subtotal, coupon input.
- **Checkout:** Isolated page. No navbar distractions. Multi-step: Login -> Shipping -> Payment.

---

## 12. OWNER PROFILE SHOWCASE SPECIFICATIONS

**Subject:** Kajal Dutta  
**Placement:** Dedicated "Heritage/About" Page & Landing Page snippet.

### 12.1 Section Architecture
- **Left Column:** A high-end, monochrome/warm-toned portrait of Kajal Dutta in a premium setting.
- **Right Column:**
  - **Typography:** `h2` "A Legacy of Trust" 
  - **Body:** Story detailing vision, expertise, and commitment to purity.
  - **Signature:** An elegant SVG script of Kajal Dutta's signature.
  - **Trust Metrics:** "X Years of Excellence", "X+ Happy Families".

---

## 13. E-COMMERCE FEATURE SPECIFICATIONS

- **Wishlist:** Saved locally for guests, in DB for registered users. Heart icon fills with gold animation.
- **Coupons:** Real-time validation. Success states show confetti micro-interaction.
- **Live Gold Price:** Fetched via API daily. Prices on PLP/PDP recalculate automatically based on weight * live rate + making charges.
- **Invoicing:** Auto-generated PDF matching the brand's minimal aesthetic.

---

## 14. ADMIN PANEL ARCHITECTURE

A robust backend dashboard, styled cleanly (using standard UI libraries to save time, unlike the frontend).

### 14.1 Modules
1. **Dashboard:** High-level metrics (Sales, Top Products, Active Users).
2. **Product Manager:** CRUD for jewellery. Inputs for Gold Weight, Diamond Weight, Making Charge %.
3. **Live Gold Rate Manager:** Input field to lock today's rate. Updates all prices platform-wide instantly.
4. **Order Pipeline:** Kanban board (New -> Processing -> Hallmarked -> Shipped -> Delivered).
5. **Customer CRM:** Purchase history, appointment requests.
6. **WhatsApp / Call Manager:** Logs of leads generated via floating buttons.

---

## 15. FUTURE AI INNOVATIONS ROADMAP

- **Phase 1: AI Recommendations:** "Frequently Bought Together" based on purchase patterns (e.g., matching earrings for a necklace).
- **Phase 2: Virtual Try-On:** AR integration allowing users to see rings on their hand or necklaces on their neck using their mobile camera.
- **Phase 3: AI Jewellery Finder:** A chat interface where users type "I need a wedding gift under 50,000" and get curated carousels.

---

## 16. OMNICHANNEL COMMUNICATION INTEGRATION

- **WhatsApp Business API:** 
  - Custom pre-filled messages on PDP: "Hi, I am interested in [Product Name] - SKU: 1234. Is it available?"
  - Automated Order Confirmations & Tracking URLs sent via WhatsApp.
- **Call Integration:** One-tap `tel:` links masked behind "Consult an Expert" buttons for high-ticket items (e.g., Diamond Solitaires).

---

## 17. SEO & DISCOVERABILITY BLUEPRINT

- **Technical SEO:** Server-Side Rendering (SSR) via Next.js for perfect indexing.
- **Schema Markup:**
  - `Organization` (Mira Jewellers, Logo, Contact)
  - `Product` (Name, Image, Price, Availability, AggregateRating)
  - `BreadcrumbList`
- **Dynamic Meta:** Auto-generated Titles: `Buy [Product Name] in [Metal] Online | Mira Jewellers`
- **Performance:** Strict adherence to Core Web Vitals (LCP < 2.5s, CLS < 0.1).

---

## 18. DATABASE SCHEMA ARCHITECTURE (NoSQL - MongoDB representation)

### `Products` Collection
```json
{
  "_id": "ObjectId",
  "sku": "MJ-RNG-001",
  "name": "The Timeless Solitaire",
  "category": "Rings",
  "metal": { "type": "Gold", "purity": "18K", "weight_grams": 4.5 },
  "stones": [
    { "type": "Diamond", "cut": "Round", "carat": 1.0, "clarity": "VVS1" }
  ],
  "base_making_charge": 5000,
  "images": ["url1", "url2"],
  "stock": 10
}
```

### `Users` Collection
```json
{
  "_id": "ObjectId",
  "phone": "+919876543210",
  "name": "Aditi Sharma",
  "wishlist": ["ProductId_1", "ProductId_2"],
  "addresses": [{ "type": "Home", "city": "Kolkata", "zip": "700001" }]
}
```

---

## 19. TECHNOLOGY STACK ROADMAP

### 19.1 Frontend (User Facing)
- **Current / Immediate:** Pure HTML5, Vanilla CSS3 (Custom Properties), Vanilla JS. *Reasoning: Total control over animations and zero framework bloat for the absolute highest performance.*
- **Phase 2 (Scaling):** React.js (Next.js) for robust routing, state management, and SSR.
- **Styling:** Custom CSS/Tailwind (configured exactly to the Design Tokens).
- **Animations:** GSAP (GreenSock).

### 19.2 Backend & Infrastructure
- **Server:** Node.js with Express.js.
- **Database:** MongoDB (Mongoose ORM).
- **Media Storage:** Cloudinary (On-the-fly WebP conversion & cropping).
- **Authentication:** JWT (JSON Web Tokens) with OTP via SMS/WhatsApp.
- **Payments:** Razorpay / Stripe.

---

**END OF DOCUMENT**  
*Property of Mira Jewellers. Created by Senior Architecture Team.*
