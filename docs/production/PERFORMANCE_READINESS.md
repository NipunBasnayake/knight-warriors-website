# Knight Warriors Chess Academy — Performance Readiness Report

**Owner:** Agent 07 (Performance Engineer)

> **Explicit Measurement Caveat:** Lighthouse and real/lab Core Web Vitals (**LCP, INP, CLS, FCP, TTFB**) have **NOT** been measured in this environment. No scores are claimed. Run Lighthouse Mobile & Desktop against the HTTPS staging/production URL once deployed (and again after replacing placeholder media).

## 1. Asset Payload & Cleanup Summary

| Asset Group | Before Phase 3 | After Phase 3 | Change |
|---|---:|---:|---|
| Raw unreferenced `.jpg`s in `public/` | `9,507,400 B` (4 files) | **`0 B`** (moved to `assets-src/placeholders/`) | **-100% public exposure** |
| Stale `README.md` in `public/` | `451 B` | **`0 B`** (moved to `docs/internal/`) | **-100% public exposure** |
| Active referenced `public/images/` | `431,846 B` (7 files) | `431,846 B` (7 files) | Clean & preserved |
| Preserved `knight-warriors-logo.webp` master | `85,896 B` (`2000×2000`) | `85,896 B` (not rendered in DOM) | Preserved per project rule |
| Total `public/images/` size | `10,025,593 B` | **`517,742 B`** | **-94.8%** |

Active rendered image files:
- `knight-warriors-logo-sm.webp`: `4,014 B` (`128×128`)
- `stock-students-coaching.webp`: `89,894 B` (`1600×1068`)
- `stock-classroom-learning.webp`: `82,752 B` (`1600×1068`)
- `stock-tournament-action.webp`: `78,074 B` (`1600×1066`)
- `stock-tournament-overview.webp`: `176,020 B` (`900×1200`)
- `stock-chess-pieces-{dark,grey}-unavailable.svg`: `547 B` / `545 B`

## 2. Loading, Fonts, Client JS & Animations

- **Hero preload:** Primary hero image (`images.students`) and header logo (`4 KB`) use Next.js 16 `preload` prop. All other images use lazy loading.
- **CLS protection:** Every `<Image>` receives exact intrinsic `width`/`height` matching actual file dimensions; CSS constrains container heights/grids; `next/font/google` uses `display: 'swap'`.
- **Fonts:** Self-hosted `Manrope` (`400–800`, `latin`) and `Noto_Sans_Sinhala` (`400, 600, 700`, `sinhala`) — zero runtime requests to Google Fonts.
- **Client JS boundary:** Only `app/client-components.tsx` (`Header`, `GalleryGrid`) is `'use client'`. All 39 route views, `Footer`, `StockImage`, and `SiteChrome` are React Server Components. Runtime `dependencies` contains only `next`, `react`, `react-dom` (zero unused dependencies).
- **Note on Turbopack bundle sizes:** Previous webpack bundle figures (`139 B` / `87.2 kB`) were from Next.js `14.2.15`. Measure updated Next.js `16.5.3` Turbopack chunk sizes via DevTools or bundle analyzer against staging.
- **Animation observation:** `.hero-art` animates from `opacity: 0` with `0.18s` delay / `1.1s` fade-in. Test during Lighthouse; if mobile LCP is penalized, change `.hero-art` to start at `opacity: 1` (transform-only subtle reveal). `prefers-reduced-motion: reduce` disables animations and hover transforms.

## 3. Caching Strategy

- **`/_next/static/*`:** Automatically served by Next.js with `Cache-Control: public, max-age=31536000, immutable`.
- **`/images/:path*` (added in `next.config.mjs`):** `Cache-Control: public, max-age=86400, stale-while-revalidate=604800` — safe non-immutable caching because image filenames are unhashed.
- **SSG HTML pages:** Preserve `rsc` request header & `_rsc` query string in proxy/CDN cache keys; purge on deploy.

## 4. Target Performance Budgets (Verify with Lighthouse on HTTPS Staging)

| Metric | Target | Status |
|---|---|---|
| Mobile LCP | `<= 2.5s` | Pending live Lighthouse |
| CLS | `<= 0.1` (target `0.00`) | Pending live Lighthouse |
| INP | `<= 200ms` | Pending live Lighthouse |
| Total active page images | `<= 500 KB` | **431.8 KB total site-wide** (PASS) |
| Image optimization pipeline | `sharp@0.35.6` WebP Q78 max `1600×1200` | **PASS** |
