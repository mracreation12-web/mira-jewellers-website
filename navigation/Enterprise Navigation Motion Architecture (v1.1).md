# Implementation Plan — Enterprise Navigation Motion Architecture (v1.1)

This plan outlines the implementation of Phase 02 of the high-performance, modular, event-driven Navigation Motion Architecture for the Mira Jewellers website.

## User Review Required

> [!IMPORTANT]
> - **Zero CSS/HTML File Changes**: We will not modify the static `index.html` or `style.css` files. All required elements (such as the dynamic active-underline indicator, overlay backdrops, and diagnostics panel) will be injected dynamically via JavaScript.
> - **Hero System Safeguard**: The Hero GSAP systems, media players, and page triggers remain completely untouched.
> - **API Preservation**: All public methods of `NavigationAnimation` expected by `NavigationController`, `NavigationMegaMenu`, `NavigationSearch`, and `NavigationMobile` will be fully preserved and implemented.

---

## Proposed Changes

### Component: Navigation Animation System

#### [MODIFY] [navigation-tokens.js](file:///c:/Users/LENOVO/OneDrive/Desktop/jewlery%20shop/navigation-tokens.js)
- Reorganize all magic numbers and animation parameters into a unified, centralized tokens structure.
- Tokens will include: `Duration`, `Delay`, `Ease`, `Opacity`, `Scale`, `Translate`, `Blur`, `Shadow`, `Glow`, `Elevation`, `GlassBlur`, `AnimationBudget`, `HoverDelay`, `RevealOffset`.

#### [MODIFY] [navigation-animation.js](file:///c:/Users/LENOVO/OneDrive/Desktop/jewlery%20shop/navigation-animation.js)
We will rewrite `navigation-animation.js` to implement the complete enterprise motion layer and runtime orchestrator:

```mermaid
graph TD
    A[NavigationController] --> B[NavigationAnimation]
    B --> C[Motion State Machine]
    B --> D[Timeline Lifecycle Manager]
    B --> E[Timeline Label Registry]
    B --> F[Motion Scheduler & Queue]
    B --> G[Conflict Resolver & Lock Manager]
    B --> H[Timeline Pool & Motion Cache]
    B --> I[Motion Metrics API & Event Bus]
    B --> J[Motion Theme & Strategy Layers]
    B --> K[Adaptive Quality Engine & Budget Controller]
    B --> L[Scroll Sync & Header State Machine]
    B --> M[Production Diagnostics Overlay]
```

1. **Motion State Machine & Header State Machine**
   - Centralizes state management (`UNINITIALIZED`, `READY`, `IDLE`, `HOVER`, `OPENING`, `OPEN`, `ACTIVE`, etc.).
   - Header behavior transitions cleanly through `Transparent`, `Glass`, `Solid`, `Compressed`, `Expanded`, `Hidden`, `Visible`, `Elevated`, `Animating`.

2. **Timeline Lifecycle Manager & Label Registry**
   - Strictly manages GSAP timelines through `Create` -> `Configure` -> `Register` -> `Play` -> `Pause` -> `Complete` -> `Destroy` -> `Cleanup`.
   - Utilizes centralized timeline labels to avoid hardcoded string values.

3. **Motion Scheduler, Queue, and Conflict Resolver**
   - Schedules animations based on priority and frame coordination.
   - Centralized queue prevents conflicting animations from executing simultaneously (e.g. Mega Menu closing gracefully when Search overlay is triggered).
   - Motion Lock Manager ignores duplicate animation requests during active transitions.

4. **Timeline Pool & Motion Cache**
   - Reuses and recycles timelines (`Acquire`, `Release`, `Reset`) to minimize GC overhead.
   - Caches computed translate offsets, hover bounds, and motion presets.

5. **Motion Event Bus, Theme Manager, and Plugin Loader**
   - Integrates a custom event bus to decouple animation layers.
   - Theme manager adapts motion characteristics (`Luxury`, `Minimal`, `Seasonal`) on the fly.
   - Plugin Loader validates and registers custom animation plugins.

6. **Strategy Layer & Adaptive Quality Engine**
   - Supports different strategies (`Luxury`, `Minimal`, `Reduced Motion`, `Performance`).
   - Dynamically scales quality based on hardware capabilities (CPU/GPU/Battery) by adjusting blur, stagger, shadow, and transform complexity.

7. **Scroll Synchronization Manager & Budget Controller**
   - Synchronizes header compression, transparency, and elevations with scroll velocity and progress without interfering with ScrollTrigger.
   - Continuously monitors frame times and drops filters/effects if budget is exceeded.

8. **Active Underline Indicator & Link Reveal System**
   - Dynamically injects a moving underline indicator that slides and resizes on link hover/focus.
   - Animates links and menus using staggered clip/mask reveal presets.

9. **Production Diagnostics Panel**
   - Exposes scheduler queue status, active locks, current strategy, budget constraints, memory, and performance metrics in the local debug panel.

---

## Verification Plan

### Automated & Manual Verification
1. **Bootstrap Validation**: Verify page loads with zero console errors/warnings.
2. **Interactive Testing**:
   - Hover over header navigation links to verify smooth sliding gold underline.
   - Tab through header elements using keyboard to verify underline follows focus state.
   - Open Mega Menu to verify cinematic staggered reveal. Close it to verify perfect reverse transition.
   - Trigger search overlay and mobile drawers to check entrance animations and keyboard focus traps.
   - Scroll down to check header compression and sticky/elevated transformations.
3. **Accessibility**: Enable reduced-motion in OS settings and verify animations fall back to instant transitions.
4. **Performance**: Verify 60fps scrolling and hover responses without layout shifts.
