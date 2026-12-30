# Knight Warriors Chess Academy — QA Baseline Report

**Date:** 30 December 2026  
**Branch:** `dev` (HEAD `3094e41 Add placeholder images and scripts for asset management`)  
**Working Tree:** Clean prior to QA audit  
**Framework:** Next.js `14.2.15`, React `18.3.1`, TypeScript `5.7.2`  
**Node / npm:** `v24.14.1` / `11.19.0`  

## 1. Baseline Automated Checks

| Check | Command | Exit Code | Result |
|---|---|---:|---|
| TypeScript | `npm run typecheck` | `0` | Pass (0 errors) |
| ESLint | `npm run lint` | `0` | Pass (0 warnings/errors; note 2 file-wide `eslint-disable` pragmas) |
| Production Build | `npm run build` | `0` | Pass — 44 static pages generated (`/_not-found`, 39 `/[[...slug]]` paths, `/robots.txt`, `/sitemap.xml`) |
| Dependency Audit | `npm audit --json` | `1` | 9 vulnerabilities (1 critical, 5 high, 3 moderate) |

**Build Size Summary (Baseline):**
- Shared First Load JS: `87.1 kB`
- `/[[...slug]]`: `7.34 kB` (`94.5 kB` First Load JS)
- `/_not-found`: `873 B` (`88 kB` First Load JS)

## 2. Baseline Route & Header Check (`http://127.0.0.1:3000`)

- **Valid routes tested:** 39 content routes + `/robots.txt` + `/sitemap.xml` = 41 endpoints (all HTTP `200`).
- **Invalid/edge routes failures:**
  - `/programmes/beginner-chess-programme/extra` → **HTTP `200`** (expected `404`)
  - `/coaches/hasantha-abeywardhana/extra` → **HTTP `200`** (expected `404`)
  - `/branches/nattandiya/extra` → **HTTP `200`** (expected `404`)
  - `/events/junior-chess-championship/extra` → **HTTP `200`** (expected `404`)
  - `/gallery/training-sessions/extra` → **HTTP `200`** (expected `404`)
  - Requesting `/ABOUT` (uppercase) poisoned `.next/server/app/about.html` & `.meta` with a cached **HTTP `404`** on Windows NTFS because `dynamicParams` defaulted to `true`.
- **Duplicate titles:** All 2 coach detail routes and all 7 branch detail routes rendered `<title>Knight Warriors Chess Academy | Knight Warriors Chess Academy</title>`.
- **Canonical URLs:** `0 / 39` pages had `rel="canonical"`.
- **Landmark structure:** `38 / 39` pages had `<h1>` outside `<main>`.
- **Security headers on `GET /`:** None present (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy` all absent). `poweredByHeader: false` was already set.
- **Sitemap URLs:** 37 URLs (omits `/achievements/verified-records` and `/news/academy-note`).
- **Assets verified:** 7 referenced image assets all returned HTTP `200`; 37 unique internal links returned HTTP `200` (4 routes orphaned with zero inbound links).

## 3. Baseline Live Browser Observations (`http://localhost:3000`)

- **Console errors:** 0
- **Network errors on valid routes:** 0 (`GET /does-not-exist` returned expected HTTP `404`)
- **Confirmed visual/UX defects observed in browser:**
  1. `/gallery` album `<button>` cards displayed browser default borders and centered text; `"STOCK PHOTO — REPLACE"` overlapped `"View album preview ↗"` and bottom half of titles on cards 7–8.
  2. Home Gallery `"STOCK PHOTO — REPLACE"` overlapped `"Album preview"` on all 5 cards.
  3. Double-stacked `"STOCK PHOTO — REPLACE"` labels on failed-download SVG placeholders (`greyPieces`, `darkPieces`).
  4. Hero inset photo & About caption card occluded/clipped `"STOCK PHOTO — REPLACE"` badges across `1440px`, `1024px`, `768px`, and `320px`.
  5. Header `"Enquire now"` button hidden at `768×1024` and `1024×768`.
  6. Mobile hamburger button (`.mobile-toggle`) immediately received unwanted focus ring on every page load (`375×812`, `320×700`).
  7. Mobile menu had no active page indicator (`aria-current="null"` on `/about`).
  8. `/does-not-exist` rendered unbranded default Next.js 404 page.
  9. `/programmes/beginner-chess-programme/extra` rendered HTTP `200`.
- **Overflow checks (Baseline):** `375×812` (`360/375`), `320×700` (`305/320`), `768×1024` (`753/768`), `1024×768` (`1009/1024`) — 0 horizontal overflow on homepage.

## 4. Baseline Asset Inventory

| File | Size | Dimensions | Format |
|---|---:|---|---|
| `public/images/knight-warriors-logo.webp` | 85,896 B | 2000×2000 | WebP |
| `public/images/placeholders/stock-classroom-learning.webp` | 100,548 B | 1600×1068 | WebP |
| `public/images/placeholders/stock-students-coaching.webp` | 106,336 B | 1600×1068 | WebP |
| `public/images/placeholders/stock-tournament-action.webp` | 91,508 B | 1600×1066 | WebP |
| `public/images/placeholders/stock-tournament-overview.webp` | 501,010 B | 1600×2133 | WebP |
| `public/images/placeholders/stock-chess-pieces-dark-unavailable.svg` | 696 B | 1200×800 | SVG |
| `public/images/placeholders/stock-chess-pieces-grey-unavailable.svg` | 697 B | 1200×800 | SVG |
| `public/images/placeholders/*.jpg` (4 raw originals, unreferenced) | 9,507,400 B | 3000–6016px | JPEG |
| `public/images/placeholders/README.md` (stale, publicly served) | 451 B | — | Markdown |

## 5. Multi-Agent Audit Inputs

- **Agent 01 (QA Lead):** Baseline checks, route/header HTTP script, asset metadata script, coordination.
- **Agent 02 & 05 (Frontend & Functionality):** Source/SSR/routing/content parity audit.
- **Agent 03, 04 & 06 (UI/UX, Responsive, SEO & Accessibility):** CSS, contrast math, breakpoint analysis, metadata & landmark audit.
- **Agent 07 & 08 (Performance & Security):** Bundle, image pipeline, headers, env/secrets, scripts & config audit.
- **Browser QA Tester:** Live Chromium verification across `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×700`.
