# Animation Architecture — Knight Warriors Chess Academy

**Date:** 31 December 2026  
**Framework:** Next.js `16.5.3` (App Router, Turbopack, SSG) · React `19.3.1` · `motion@15.0.4`

## 1. Library Selection & Bundle Strategy

- **Selected:** `motion@15.0.4` (official current React 19 / Next.js 16 package, replacing legacy `framer-motion` imports).
- **Avoided:** GSAP, Anime.js, Lottie, Lenis (zero overlapping libraries, zero unnecessary weight).
- **Bundle Optimization:**
  - Root `MotionProvider` uses **`<LazyMotion features={domAnimation} strict>`**.
  - All animated elements use the lightweight **`m.*`** component namespace (never the full `motion.*` bundle).
  - `strict` mode catches accidental `motion.*` imports during development.
  - Simple hover/focus/active micro-interactions (button lift, card elevation, arrow shift, thumbnail zoom) remain **pure CSS transitions** with zero JS cost.

## 2. Server vs Client Component Boundaries

**Goal:** Keep **all 39 content routes** in `app/[[...slug]]/page.tsx` and `app/layout.tsx`, `app/components.tsx`, `app/not-found.tsx` as **React Server Components**!

| File | Boundary | Responsibility |
|---|---|---|
| `app/motion-tokens.ts` | Shared (pure TS) | Motion durations, easing curves, spring configs, viewport defaults |
| `app/motion.tsx` | `'use client'` | `MotionProvider`, `ScrollProgress`, `PageEntrance`, `Reveal`, `StaggerGrid`, `StaggerItem`, `HeroKnightPath`, `CountUp` |
| `app/client-components.tsx` | `'use client'` | `Header` (`layoutId` nav indicator + `AnimatePresence` mobile drawer), `GalleryGrid` (`AnimatePresence` modal + directional slide) |
| `app/layout.tsx` | **Server Component** | Wraps `{children}` in `<MotionProvider>` + `<ScrollProgress />` (keeps metadata & JSON-LD purely server-rendered) |
| `app/components.tsx` | **Server Component** | `SiteChrome` places `<PageEntrance>` around `{children}` inside `<main>`, keeping `<Header>` & `<Footer>` mounted cleanly |
| `app/[[...slug]]/page.tsx` | **Server Component** | All 39 SSG routes stay server-rendered; composes `<Reveal>`, `<StaggerGrid>`, `<StaggerItem>`, `<HeroKnightPath>`, `<CountUp>` declaratively |

## 3. Page Transition Strategy for Catch-All App Router (`[[...slug]]`)

- Because Next.js App Router renders `[[...slug]]/page.tsx` as prerendered SSG pages, traditional Pages Router `AnimatePresence mode="wait"` exit transitions risk race conditions, content flashing, and delayed navigation.
- **Chosen safe pattern:** `<PageEntrance>` inside `SiteChrome` keys its inner `<m.div>` by `usePathname()` with `initial={{ opacity: 0, y: 10 }}` → `animate={{ opacity: 1, y: 0 }}` (`320ms`, `EDITORIAL_EASE`) — using `initial={false}` on very first mount so SSR hero content paints immediately without waiting for JS hydration!
- Result: Instant click response, crisp slide-in on every internal `<Link>` transition, zero broken back/forward history, zero impact on static generation, metadata, canonical URLs, or HTTP `404` status codes!

## 4. Reduced Motion & Progressive Enhancement

1. `<MotionConfig reducedMotion="user">` wraps the entire app inside `MotionProvider`.
2. CSS `@media (prefers-reduced-motion: reduce)` in `styles/theme.css` disables scroll-behavior, clamps durations to `0.01ms`, and suppresses hover transforms.
3. `ScrollProgress` checks `useReducedMotion()` and hides itself when reduced motion is preferred.
4. `HeroKnightPath` renders its full subtle vector path immediately under reduced motion.
5. `CountUp` jumps straight to the target value (`7`) under reduced motion.
6. `PageEntrance` uses `initial={false}` on initial SSR load so content is immediately readable even before hydration completes.
