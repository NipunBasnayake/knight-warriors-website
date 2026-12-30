# Knight Warriors Chess Academy — Performance & Image Optimization Report

## 1. Before vs After Comparison

| Metric | Baseline | Post-Fix | Change |
|---|---:|---:|---|
| `/[[...slug]]` Route JS Chunk | `7.34 kB` | **`139 B`** | **-98.1%** (split static components back to Server Components) |
| Shared First Load JS | `87.1 kB` | `87.2 kB` | +0.1 kB (minimal `next/link` overhead) |
| Header / Footer Logo Asset | `85,896 B` (`2000×2000`) | **`4,014 B`** (`128×128` `knight-warriors-logo-sm.webp`) | **-95.3%** *(original preserved)* |
| `stock-tournament-overview.webp` | `501,010 B` (`1600×2133`) | **`176,020 B`** (`900×1200`) | **-64.9%** |
| `stock-classroom-learning.webp` | `100,548 B` (`1600×1068`) | **`82,752 B`** (`1600×1068`) | **-17.7%** |
| `stock-students-coaching.webp` | `106,336 B` (`1600×1068`) | **`89,894 B`** (`1600×1068`) | **-15.5%** |
| `stock-tournament-action.webp` | `91,508 B` (`1600×1066`) | **`78,074 B`** (`1600×1066`) | **-14.7%** |
| Render-blocking font `@import` | External Google Fonts CSS `@import` | Self-hosted `next/font/google` (`display: 'swap'`) | **Eliminated** |
| Internal Navigation | Raw `<a href>` full page reloads | `next/link` client-side prefetch & transitions | Improved UX |

## 2. Script & Pipeline Fixes

- **`scripts/optimize-images.ts`** updated with:
  - `.rotate()` for EXIF orientation safety on future camera photos.
  - Bounding box `resize({ width: 1600, height: 1200, fit: 'inside', withoutEnlargement: true })` so portrait photos stay lightweight.
  - Case-insensitive extension filter (`/\.(jpe?g|png)$/i`).
  - Per-file error handling & non-zero exit code if any file fails.
- **`StockImage`** now passes exact intrinsic `width`/`height` from `ImageAsset` (preventing aspect mismatch/CLS) and slot-accurate `sizes` attributes.
- **Note on `Lighthouse` / Core Web Vitals:** A formal Lighthouse CLI audit was not executed in this environment; lab CWV scores (LCP, INP, CLS) should be captured against the production HTTPS deployment once real academy photography replaces placeholders.

## 3. Deferred Recommendations (Pre-Launch)

1. **Relocate raw `.jpg` originals out of `public/` (`KW-016`):** The 4 unreferenced source JPEGs in `public/images/placeholders/` total **9.51 MB** (plus stale `README.md`). Kept untouched during QA to preserve assets, but before deploying publicly, move them to `assets-src/placeholders/` and point `scripts/optimize-images.ts` to read from `assets-src/` and write into `public/images/placeholders/`.
2. **Re-enable Next.js Image Optimization (`KW-019`):** `images: { unoptimized: true }` in `next.config.mjs` prevents AVIF/WebP negotiation and responsive `srcset` generation. Keep it disabled only if static export is required; otherwise, upgrade Next.js first (see `SECURITY_REPORT.md`) and remove `unoptimized: true`.
3. **Replace remaining 2 failed-download placeholder SVGs** (`stock-chess-pieces-*-unavailable.svg`) with authorized academy photos when supplied.
