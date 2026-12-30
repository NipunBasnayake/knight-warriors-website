# Knight Warriors Chess Academy — Final QA Report

**Date:** 30 December 2026  
**Branch:** `dev` (uncommitted working-tree remediation; no commits, pushes, or deployments performed)  
**QA Coordinator:** Agent 01 + 3 Specialized Audit Teams (Agents 02–08) + Live Browser QA Subagent  

## 1. Executive Metrics

| Metric | Result |
|---|---|
| Total Content Routes Inspected | **39** (+ 5 meta/icon/manifest routes + 15 invalid/edge routes) |
| Static Pages Generated (`next build`) | **47 / 47** (up from 44 with `/icon.png`, `/apple-icon.png`, `/manifest.webmanifest`) |
| Total Issues Discovered | **37** (2 Critical · 17 High · 14 Medium · 4 Low) |
| Issues Fixed | **34** *(33 fully fixed + `KW-036` `.gitignore` hardened with script notes documented)* |
| Issues Deferred (documented) | **3** (`KW-016` raw JPG relocation, `KW-019` `images.unoptimized`, `KW-030` major dependency upgrades) |
| Remaining Open Critical Defects | **0** |
| Remaining Open High Defects | **0** functional/visual/a11y *(3 launch-gated/perf/dep items explicitly deferred)* |
| TypeScript (`npm run typecheck`) | **PASS** (0 errors) |
| ESLint (`npm run lint`) | **PASS** (0 warnings, 0 errors, 0 file-wide `eslint-disable` pragmas) |
| Production Build (`npm run build`) | **PASS** (47/47 static pages; `/[[...slug]]` chunk `139 B`, down from `7.34 kB`) |
| Live Browser Regression Testing | **PASS** (0 console errors, 0 failed network requests, 0 favicon 404s) |
| Responsive Testing | **PASS** across `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×700` (0 horizontal overflow) |

## 2. Highlights of Fixes Applied

1. **Critical Routing Bugs Fixed:** Added `export const dynamicParams = false;` (prevents `/ABOUT` from poisoning `/about` with a cached 404 on Windows NTFS) and enforced exact segment-length validation (all extra trailing segments now return HTTP `404` branded page).
2. **Visual & Overlay Bugs Fixed:** Reset native button styles on `/gallery` `.album-card`, moved `.stock-label` pills clear of overlays/secondary photos across all breakpoints, and removed duplicate baked text from failed-download SVG placeholders.
3. **Accessibility & Contrast Fixed:** Fixed mobile initial focus theft, added full `GalleryGrid` keyboard modal (Tab trap, Escape, ArrowLeft/ArrowRight, scroll lock, focus restoration), moved `<main>` into `SiteChrome` (wrapping `<h1>` & `<CTA>` on all 39 pages), added skip link, fixed heading hierarchy & `lang="si"`, upgraded small-text contrast tokens for WCAG AA, and added white focus rings on dark/blue surfaces.
4. **Responsive Fixes:** Moved mobile menu breakpoint to `960px` (preserving `Enquire now` CTA on all widths), added 2-col tablet grids, stacked `.branch-layout` at `<=1024px`, fixed gallery mobile row count & footer orphan cells, prevented 320px email/ring overflow, and raised touch targets to `>=44px`.
5. **SEO, Performance & Security Fixed:** Fixed all 9 duplicate coach/branch titles, added canonical URLs, per-page OG/Twitter (`1600×1068`), `SportsOrganization` JSON-LD, `noindex` on draft-only routes, `ALLOW_INDEXING` toggle, `next/font/google`, `next/link`, Server Component split (`7.34 kB → 139 B`), image optimization (`overview` WebP `-64.9%`, logo `-95.3%`), branded `not-found.tsx`, favicon/apple-icon/manifest, and HTTP security headers in `next.config.mjs`.

## 3. Production Readiness Verdict

**Conditionally Ready for Staging / Pre-Launch Review — Complete 4 items before public production launch:**
1. **Upgrade `next`** from `14.2.15` to a patched `14.2.x` (`>=14.2.35`) or supported major release (and align `eslint-config-next`/`sharp`).
2. **Replace stock placeholders & draft copy** (coach portraits, verified achievements, confirmed schedules/programmes, legal review of `/privacy`, OG preview image).
3. **Move 9.51 MB raw `.jpg` originals + stale `README.md`** out of `public/images/placeholders/` into a non-public source directory (e.g. `assets-src/`).
4. **Configure HTTPS, `HSTS`, `CSP`, and `NEXT_PUBLIC_SITE_URL`** on the hosting provider (and set `ALLOW_INDEXING=false` on preview/staging environments).

## 4. QA Report Artifacts

- [BASELINE_REPORT.md](file:///d:/Projects/knight-warriors-website/docs/qa/BASELINE_REPORT.md)
- [ISSUE_REGISTER.md](file:///d:/Projects/knight-warriors-website/docs/qa/ISSUE_REGISTER.md)
- [ROUTE_TEST_REPORT.md](file:///d:/Projects/knight-warriors-website/docs/qa/ROUTE_TEST_REPORT.md)
- [RESPONSIVE_TEST_REPORT.md](file:///d:/Projects/knight-warriors-website/docs/qa/RESPONSIVE_TEST_REPORT.md)
- [ACCESSIBILITY_REPORT.md](file:///d:/Projects/knight-warriors-website/docs/qa/ACCESSIBILITY_REPORT.md)
- [PERFORMANCE_REPORT.md](file:///d:/Projects/knight-warriors-website/docs/qa/PERFORMANCE_REPORT.md)
- [SECURITY_REPORT.md](file:///d:/Projects/knight-warriors-website/docs/qa/SECURITY_REPORT.md)
- [FINAL_QA_REPORT.md](file:///d:/Projects/knight-warriors-website/docs/qa/FINAL_QA_REPORT.md)
