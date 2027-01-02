# Animation Regression QA Report — Phase 5

**Date:** 31 December 2026  
**Server:** `http://localhost:3001` (Production build, Next.js `16.5.3` + React `19.3.1` + `motion@15.0.4`)

## 1. Automated Verification

| Check | Result |
|---|---|
| `npm run typecheck` | **PASS** (`0` errors) |
| `npm run lint` (`eslint .`) | **PASS** (`0` errors, `0` warnings) |
| `npm audit --omit=dev --audit-level=high` | **PASS** (`0` vulnerabilities) |
| `npm run build` (Turbopack) | **PASS** (`46/46` static pages) |
| `node scripts/smoke-test.mjs --base=http://127.0.0.1:3001 --expect-indexing=false` | **PASS** (`39/39` valid, `14/14` branded `404`s, `7/7` assets, `CSP-Report-Only` present, `0` failures) |

## 2. Live Browser Regression Testing

- **Console errors:** `0` across all desktop, laptop, tablet, mobile, gallery, navigation, and 404 tests.
- **Failed network requests:** `0` on valid routes (`1` intentional HTTP `404` on `/does-not-exist`).
- **Desktop `1440×900`:**
  - Hero renders immediately with `.hero-knight-path` SVG cleanly framed and zero overlap against hero photos/stamp.
  - `.kw-scroll-progress` scales smoothly with scroll (`537.62px × 3px` mid-page).
  - Progressive scroll across all `10` sections confirmed `hiddenZeroOpacityCount: 0` (every card/section reaches `opacity: 1`).
  - Navigation (`About` → `Programmes` → `Coaches` → `Gallery`): `.nav-active-bar` moves smoothly (`totalActiveBars: 1` per route); browser back/forward & hard reload on `/programmes/beginner-chess-programme` (`200`) passed.
  - `/gallery`: all 8 album tiles fade in cleanly; lightbox opens, `→` advances to card 2, `←` returns to card 1, `Escape` closes and restores focus to gallery button.
  - `/does-not-exist`: HTTP `404` branded `"That square is empty."`.
- **Responsive Viewports:**
  - `1024×768`: **PASS** (`0` overflow).
  - `768×1024`: **PASS** (`0` overflow; `.hero-knight-path` tightened to `165×114.2px` after initial pass).
  - `375×812`: **PASS** (`0` overflow, all staggered cards reach `opacity: 1`, mobile drawer opens/staggers, `Escape` closes and restores focus to `.mobile-toggle`).
  - `320×700`: **PASS** (`0` overflow, `.hero-knight-path` cleanly hidden).

## 3. Defect Found & Fixed During Phase 5 QA

- **`.fact span` specificity bug (`app/globals.css`):** Because `CountUp` wraps `7` in `<strong><span>7</span></strong>`, the broad `.fact span` rule shrank `"7"` to `15px` height instead of matching `"2015"` and `"2 ways"` (`28.75px`). Fixed by scoping the label rule to **`.fact > span`** — re-verified visually and via bounding boxes (`"2015"`, `"7"`, and `"2 ways"` all measure **`28.75px`** height at **`y: 819.11`**).
- **Tablet `.hero-knight-path` positioning (`app/globals.css`):** Added `@media (max-width: 820px)` sizing (`165px`) so it frames the upper-left arch curve cleanly at `768×1024`.

## 4. Known Limitations

- `prefers-reduced-motion: reduce` could not be emulated via `page.emulateMedia()` in this browser tool (verified via code & CSS audit).
- Formal Lighthouse Mobile & Desktop runs remain pending live HTTPS Vercel Preview deployment.
