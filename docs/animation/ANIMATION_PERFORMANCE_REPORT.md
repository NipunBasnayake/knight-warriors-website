# Animation Performance Report — Phase 5

**Date:** 31 December 2026

> **Measurement Caveat:** Formal Lighthouse Mobile/Desktop CLI scores and field Core Web Vitals (**LCP, INP, CLS**) were **not** executed in this environment. No fabricated scores are reported.

## 1. Optimization Measures Applied

- **`LazyMotion` + `domAnimation` + `strict`:** Loads only the core DOM animation feature subset (excludes heavy layout-projection/drag engines like `domMax`).
- **GPU-composited properties only:** `transform`, `opacity`, and SVG `pathLength` — zero animated `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Zero per-frame React state updates:** `ScrollProgress` and `CountUp` use Motion `MotionValue` / `useSpring` / `useTransform`.
- **Server Components preserved:** All 39 route views (`app/[[...slug]]/page.tsx`), `app/layout.tsx`, and `app/components.tsx` remain Server Components.
- **LCP protection:** Removed the previous `opacity: 0` initial delay on `.hero-art` (`hero-art-settle` keeps `opacity: 1` immediately); `PageEntrance` skips initial SSR mount so first paint is never hidden.
- **Minimal CSS additions:** Simple hover/press/arrow transitions stay in pure CSS with zero JS overhead.
- **No global `will-change`:** Avoided unnecessary compositor layer memory bloat.

## 2. Measured Build Artifacts (Next.js 16.5.3 Turbopack)

- **Build compile time:** `1.77s` initial Motion build / `412ms` incremental (`46/46` static pages generated in `~0.9–1.0s`).
- **Built CSS bundle:** `37.2 kB` (single stylesheet).
- **Built JS chunks (`.next/static/chunks/`, uncompressed on disk before gzip/brotli):**
  - Top chunks: `223.9 kB`, `161.7 kB`, `117.8 kB`, `110.0 kB`, `62.2 kB`, `35.2 kB`, `30.9 kB`, `25.5 kB`
  - *(Note: Next.js 16 Turbopack does not print per-route First Load JS in CLI build output; verify gzipped transfer weight and Lighthouse LCP/TBT/CLS on the live Vercel HTTPS staging URL.)*
- **Dependencies:** Added single package `motion@15.0.4`. `npm audit --omit=dev --audit-level=high`: **`0` vulnerabilities**.
