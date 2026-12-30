# Animation Implementation Report — Phase 5

**Date:** 31 December 2026  
**Library Installed:** `motion@15.0.4` (`motion/react` with `LazyMotion` + `domAnimation` + `strict`)  
**Avoided Libraries:** GSAP, Anime.js, Lottie, Lenis, custom cursor libraries.  
**Build & Runtime Target:** Next.js `16.5.3` (Turbopack, SSG) · React `19.3.1` · TypeScript `5.7.2`

## 1. Reusable Motion Primitives Created

- **`app/motion-tokens.ts`** (shared pure TS): `EDITORIAL_EASE`, `MOTION_DURATION`, `MOTION_STAGGER`, `SNAPPY_SPRING`, `SOFT_SPRING`, `VIEWPORT_ONCE`.
- **`app/motion.tsx`** (`'use client'`):
  - `MotionProvider`: `<LazyMotion features={domAnimation} strict><MotionConfig reducedMotion="user">`
  - `ScrollProgress`: `3px` brand gradient reading progress bar (`useScroll` + `useSpring`, hidden when reduced motion preferred)
  - `PageEntrance`: LCP-safe pathname-keyed `useAnimate()` entrance (`opacity: [0.35, 1]`, `y: [10, 0]`, skips initial SSR mount so zero flash/LCP delay)
  - `Reveal`: Scroll-triggered fade-up (`once: true`, `amount: 0.12`)
  - `StaggerGrid` & `StaggerItem`: Coordinated card stagger container/item
  - `ImageReveal`: Subtle scale settle (`1.035 → 1`) for editorial photography
  - `HeroKnightPath`: Chess-knight-inspired SVG `pathLength` line draw + origin/destination dots (`aria-hidden="true"`)
  - `CountUp`: SSR-safe `MotionValue` count-up (`7` rendered in SSR HTML; animates `0 → 7` once in view)

## 2. Pages & Components Enhanced

- **`app/layout.tsx`:** Wrapped `{children}` in `<MotionProvider>` + `<ScrollProgress />` (remained Server Component; metadata, fonts, JSON-LD untouched).
- **`app/components.tsx`:** Wrapped `{children}` inside `<main id="main-content">` with `<PageEntrance>` (remained Server Component).
- **`app/client-components.tsx`:**
  - `Header`: Sliding `layoutId="active-nav-indicator"` red bar on desktop nav, tactile tap feedback on `.mobile-toggle`, `AnimatePresence` animated mobile drawer with staggered link items (`40ms`), preserving `Escape`, outside-click, resize close, and focus restoration.
  - `GalleryGrid`: Staggered album tile entrances, `whileTap` feedback, `AnimatePresence` backdrop fade + modal scale spring, directional `←` / `→` crossfade slide (`custom={direction}`), preserving `Tab` focus trap, `Escape` close, scroll lock, and focus return.
- **`app/[[...slug]]/page.tsx`:** Remained **100% Server Component**. Added `<HeroKnightPath />`, `<CountUp target={7} />`, `<Reveal>`, `<ImageReveal>`, `<StaggerGrid>`, and `<StaggerItem>` across Home, Programmes, Coaches, Branches, Events, and CTA.
- **`app/globals.css` & `styles/theme.css`:** Added `.kw-scroll-progress`, `.nav-active-bar`, `.hero-knight-path` (tablet resize `<=820px`, hidden `<=440px`), LCP-safe hero entrance keyframes (`.hero-art` starts at `opacity: 1`), button tap scale, arrow glide, `.program-card` top accent reveal on hover, `.branch-card` dot/arrow interactions, `.fact > span` specificity fix, and extended `prefers-reduced-motion` resets.

## 3. Preserved Unchanged

- Brand palette (`#193662`, `#1C84C5`, `#EE1B24`, `#9CA0A4`, `#FFFFFF`), layout, typography, photography, and stock-photo labels
- All 39 content routes, SEO metadata, canonical URLs, JSON-LD, `dynamicParams = false`, branded `404`
- `next.config.mjs` security headers, `CSP-Report-Only`, `Cache-Control`, `images: { unoptimized: true }`, `app/content.ts` Preview hardening
- Zero `vercel.json` changes, zero pushes, zero deployments
