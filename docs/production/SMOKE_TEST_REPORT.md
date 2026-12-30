# Knight Warriors Chess Academy — Smoke Test Report

**Date:** 30 December 2026  
**Owner:** Agent 08 (Release QA & CI Engineer)  
**Reusable Script:** `scripts/smoke-test.mjs`  
**Target:** Local production build (`next start -p 3001`, Next.js `16.5.3` Turbopack, `46/46` static pages)

## 1. Automated Command Results

| Check | Command | Exit Code | Result |
|---|---|---:|---|
| Clean Install Check | `npm ci --dry-run` | `0` | Pass *(full destructive `npm ci` skipped to avoid disturbing user's active `next` process PID `23384` on port `3000`)* |
| Security Audit | `npm audit` | `0` | **0 vulnerabilities** (`0` critical, `0` high, `0` moderate, `0` low) |
| TypeScript | `npm run typecheck` | `0` | Pass (0 errors) |
| ESLint | `npm run lint` | `0` | Pass (0 errors, 0 warnings) |
| Image Optimization | `npm run optimize:images` | `0` | Pass (`assets-src/placeholders/*.jpg` → `public/images/placeholders/*.webp`, Sharp `0.35.6`) |
| Production Build | `npm run build` | `0` | Pass (**46/46** static pages) |

## 2. Automated Smoke Test Runs (`scripts/smoke-test.mjs`)

| Mode | Env Vars | Valid Routes (39) | Invalid/Edge (14) | Assets (7) | `robots.txt` | Failures |
|---|---|---:|---:|---:|---|---:|
| **Staging / Fail-Safe** | *(unset)* | 39/39 `200` + `noindex` | 14/14 branded `404` | 7/7 `200` | `Disallow: /` *(no sitemap leak)* | **0** |
| **Production Simulation** | `NEXT_PUBLIC_SITE_URL=https://example.invalid ALLOW_INDEXING=true` | 39/39 `200` (`noindex` on 2 draft-only routes only) | 14/14 branded `404` | 7/7 `200` | `Allow: /` + `Sitemap: https://example.invalid/sitemap.xml` | **0** |

**Verified across both modes:**
- Unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `application/ld+json`, exactly 1 `<h1>` inside `<main>` on all 39 valid routes
- `0` duplicate titles, `0` orphaned routes
- `/ABOUT` returns immediate branded `404` (`"That square is empty."`) while `/about` stays HTTP `200`
- Security headers present on `GET /`: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Content-Security-Policy-Report-Only`, `X-Powered-By` absent
- Image caching header verified: `Cache-Control: public, max-age=86400, stale-while-revalidate=604800` on `/images/knight-warriors-logo-sm.webp`
- Public exposure check verified: `/images/placeholders/stock-classroom-learning.jpg` → **`404`**, `/images/placeholders/README.md` → **`404`**
- Meta/icon routes: `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/icon.png`, `/apple-icon.png` → all HTTP `200`

## 3. Live Browser Smoke Test (`http://localhost:3001`, Staging Mode)

| Test | Viewport | Result | Key Evidence |
|---|---|---|---|
| Homepage + CSP + Fonts + Images | `1440×900` | **PASS** | `0` console errors, `0` failed requests, `0` CSP violation reports, `16/16` images visible, both `.woff2` fonts loaded, user's Schedule card change preserved |
| `/gallery` Lightbox | `1440×900` | **PASS** | Card 1 opened → `ArrowRight` advanced to card 2 → `Escape` closed cleanly, `0` errors |
| `/contact` Links | `1440×900` | **PASS** | `tel:+94776496570`, `tel:+94778806029`, `mailto:chess.knightwarriors@gmail.com`, both `https://wa.me/...` links intact *(minor cosmetic note: `"Nattandiya , Sri Lanka"` space before comma)* |
| Mobile Nav & Overflow | `375×812` | **PASS** | `0` horizontal overflow (`360/375`), menu opens showing all 7 links, `Escape` closes cleanly |
| Branded 404 | `1440×900` | **PASS** | `/does-not-exist` returned HTTP `404` with `"That square is empty."` |

*(No Lighthouse/Core Web Vitals or real-device iOS/Android hardware testing was executed in this environment.)*
