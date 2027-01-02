# i18n Regression QA Report — Phase 6

**Date:** 01 January 2027  
**Server:** `http://localhost:3001` (Production build, Next.js `16.5.3` + React `19.3.1` + `next-intl@4.17.5` + `motion@15.0.4`)

## 1. Automated Verification

| Check | Result |
|---|---|
| Key parity (`messages/en.json` vs `messages/si.json`) | **PASS** (`333 / 333` keys, `0` missing) |
| `npm run typecheck` | **PASS** (`0` errors) |
| `npm run lint` (`eslint .`) | **PASS** (`0` errors, `0` warnings) |
| `npm audit --omit=dev --audit-level=high` | **PASS** (`0` vulnerabilities) |
| `npm run build` (Turbopack) | **PASS** (`85/85` static pages, `ƒ Proxy (Middleware)`) |
| `node scripts/smoke-test.mjs --base=http://127.0.0.1:3001 --expect-indexing=false` | **PASS** (`78/78` valid routes, `17/17` branded `404`s, `74` sitemap URLs, `222` `hreflang` entries, `7/7` assets, `0` forced `Accept-Language` redirects, `CSP-Report-Only` present, `0` failures) |

## 2. Live Browser QA & Defects Caught/Fixed

- **Fixed Defect 1 — Mobile drawer CTA contrast:** `.mobile-nav a:not(.lang-option)` overrode `.mobile-nav .kw-button` white text, rendering dark text on red for `විමසන්න ↗`. Fixed with `:not(.kw-button)` — re-verified crisp white text on red (`375×812`).
- **Fixed Defect 2 — Header language switcher soft-nav quirk:** `next/link` across `[locale]` root segment with `as-needed` prefix fired RSC fetches without updating URL on `/` and `/si/programmes/beginner-chess-programme`. Switched `LanguageSwitcher` to native `<a href={...}>` for clean full-document locale + `<html lang>` transitions — re-verified `100%` reliable on header, mobile, and footer switchers.
- **Fixed Defect 3 — Sinhala `/si/does-not-exist` fallback & hydration error #418:** Static root `app/not-found.tsx` initially rendered English on `/si/does-not-exist`, and switching via `usePathname()` caused React error `#418`. Fixed with `LocalizedGlobalNotFound` using `useSyncExternalStore` + `Manrope`/`Noto Sans Sinhala` — re-verified HTTP `404`, `<html lang="si-LK">`, H1 **`"එම කොටුව හිස්ය."`**, and **`0` console errors**.
- **Verified `/si/gallery` progressive scroll:** All **8** Sinhala album cards reach `opacity: 1; transform: none;`; lightbox opens in Sinhala, `ArrowRight` advances, `Escape` closes and restores focus.
- **Verified Responsive Viewports (`/si`):** `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×700` — **0 horizontal overflow**, clean Sinhala vowel-sign shaping & line-height, mobile drawer `Escape` closes and restores focus.
- **Testing Limitation:** Physical Android/iOS device font-shaping check and live Vercel Preview test remain pending deployment.
