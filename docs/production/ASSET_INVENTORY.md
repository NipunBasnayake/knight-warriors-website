# Knight Warriors Chess Academy — Asset Inventory

**Date:** 30 December 2026  
**Owner:** Agent 02 (Asset Engineer)

## 1. Public Production Assets (`public/` — Served to Visitors)

| Path | Size (Bytes) | Dimensions | Format | Referenced By | Status |
|---|---:|---|---|---|---|
| `public/images/knight-warriors-logo-sm.webp` | `4,014` | `128×128` | WebP | `Header`, `Footer` | Active (Official Logo UI size) |
| `public/images/knight-warriors-logo.webp` | `85,896` | `2000×2000` | WebP | Preserved master logo (not rendered directly in DOM) | Preserved Official Brand Master |
| `public/images/placeholders/stock-students-coaching.webp` | `89,894` | `1600×1068` | WebP | Home Hero, Gallery, OG/Twitter image | **Placeholder (`STOCK PHOTO — REPLACE`)** |
| `public/images/placeholders/stock-classroom-learning.webp` | `82,752` | `1600×1068` | WebP | Home Hero secondary, About, Events, Gallery | **Placeholder (`STOCK PHOTO — REPLACE`)** |
| `public/images/placeholders/stock-tournament-action.webp` | `78,074` | `1600×1066` | WebP | Achievements, Events, Gallery | **Placeholder (`STOCK PHOTO — REPLACE`)** |
| `public/images/placeholders/stock-tournament-overview.webp` | `176,020` | `900×1200` | WebP | Achievements, Gallery | **Placeholder (`STOCK PHOTO — REPLACE`)** |
| `public/images/placeholders/stock-chess-pieces-grey-unavailable.svg` | `545` | `1200×800` | SVG | Achievements, Gallery (`our-journey-since-2015`) | **Fallback Placeholder (`DOWNLOAD FAILED`)** |
| `public/images/placeholders/stock-chess-pieces-dark-unavailable.svg` | `547` | `1200×800` | SVG | Events (`online-practice-arena`), Gallery (`online-training`) | **Fallback Placeholder (`DOWNLOAD FAILED`)** |
| `app/icon.png` (generated route `/icon.png`) | `4,022` | `64×64` | PNG | Browser favicon, `manifest.ts` | Active (Official Logo) |
| `app/apple-icon.png` (generated route `/apple-icon.png`) | `19,320` | `180×180` | PNG | Apple touch icon, `manifest.ts` | Active (Official Logo) |

**Total active referenced `public/images/` payload:** `431,846 B` (`~421.7 KiB`).  
**Total `public/images/` payload (incl. preserved 2000×2000 logo master):** `517,742 B` (`~505.6 KiB`) — **down from `10,025,593 B` (`~9.56 MiB`)** before cleanup (**-94.8%**).

## 2. Non-Public Source Originals (`assets-src/` — NOT Served Publicly)

Moved safely out of `public/images/placeholders/` (zero files deleted, byte counts preserved verbatim):

| Path | Size (Bytes) | Original Dimensions | Format | Output Target |
|---|---:|---|---|---|
| `assets-src/placeholders/stock-classroom-learning.jpg` | `3,337,928` | `6016×4016` | JPEG | `public/images/placeholders/stock-classroom-learning.webp` |
| `assets-src/placeholders/stock-students-coaching.jpg` | `3,111,438` | `5706×3809` | JPEG | `public/images/placeholders/stock-students-coaching.webp` |
| `assets-src/placeholders/stock-tournament-overview.jpg` | `1,707,276` | `3000×4000` | JPEG | `public/images/placeholders/stock-tournament-overview.webp` |
| `assets-src/placeholders/stock-tournament-action.jpg` | `1,350,758` | `5702×3801` | JPEG | `public/images/placeholders/stock-tournament-action.webp` |

**Relocated stale documentation:** `public/images/placeholders/README.md` (`451 B`) → `docs/internal/legacy-placeholders-readme.md`.

## 3. Image Optimization Pipeline (`scripts/optimize-images.ts`)

- **Source directory:** `assets-src/placeholders/`
- **Output directory:** `public/images/placeholders/`
- **Library:** `sharp@0.35.6` run via `tsx@4.23.18` (`npm run optimize:images`)
- **Settings:** `.rotate()` (EXIF orientation safe) → `.resize({ width: 1600, height: 1200, fit: 'inside', withoutEnlargement: true })` → `.webp({ quality: 78, effort: 5 })`
- **Verification:** Re-ran after relocation — exited `0` and regenerated all 4 WebP files identically.
- **Public-exposure smoke check:** Both `/images/placeholders/stock-classroom-learning.jpg` and `/images/placeholders/README.md` return HTTP `404`.
