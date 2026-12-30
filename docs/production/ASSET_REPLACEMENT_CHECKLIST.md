# Knight Warriors Chess Academy — Asset Replacement Checklist

**Rule:** Do **not** remove `isPlaceholder: true` or the visible `STOCK PHOTO — REPLACE` badge on any asset until an authorized, academy-owned replacement (with parent/guardian consent where minors appear) is supplied and approved.

| ID | Asset Key (`app/content.ts`) | Current File | Affected Routes | Replacement Needed | Consent Required? | Status |
|---|---|---|---|---|---|---|
| AR-01 | `ogImage` (`app/layout.tsx`, `page.tsx`) | `stock-students-coaching.webp` (unbadged in social shares!) | All 39 pages (WhatsApp / Facebook / X previews) | Branded `1200×630` OG banner with Knight Warriors logo & tagline (or approved photo) | Yes, if minors appear | **BLOCKER** |
| AR-02 | `students` | `stock-students-coaching.webp` | `/`, `/gallery/training-sessions`, `/gallery/branches-academy-life` | Approved photo of real Knight Warriors coaching session (landscape `~3:2`, min `1600px` wide) | Yes (minors) | **BLOCKER** |
| AR-03 | `classroom` | `stock-classroom-learning.webp` | `/`, `/about`, `/events/chess-training-workshop`, `/gallery/coaches-academy-team`, `/gallery/chess-camps-workshops` | Approved classroom/lesson photo (landscape `~3:2`) | Yes (minors) | **BLOCKER** |
| AR-04 | `tournament` | `stock-tournament-action.webp` | `/`, `/events/junior-chess-championship`, `/gallery/achievements-awards` | Approved tournament/award photo (landscape `~3:2`) | Yes (minors) | **BLOCKER** |
| AR-05 | `overview` | `stock-tournament-overview.webp` | `/`, `/gallery/events-tournaments` | Approved event overview photo | Yes (minors) | **BLOCKER** |
| AR-06 | `greyPieces` | `stock-chess-pieces-grey-unavailable.svg` | `/`, `/gallery/our-journey-since-2015` | Real academy heritage/board detail photo (no stock download failure) | If people appear | **BLOCKER** |
| AR-07 | `darkPieces` | `stock-chess-pieces-dark-unavailable.svg` | `/`, `/events/online-practice-arena`, `/gallery/online-training` | Real online training / chess board photo | If people appear | **BLOCKER** |
| AR-08 | Coach 1 portrait | Initials `HA` | `/`, `/coaches`, `/coaches/hasantha-abeywardhana` | Approved portrait of Hasantha Abeywardhana (square/4:5, min `800px`) | Coach consent | HIGH |
| AR-09 | Coach 2 portrait | Initials `NB` | `/`, `/coaches`, `/coaches/nipun-basnayaka` | Approved portrait of Nipun Basnayaka (square/4:5, min `800px`) | Coach consent | HIGH |
| AR-10 | Official logo master | `knight-warriors-logo.webp` (`2000×2000`) | Brand / Print / OG generation | Request vector SVG or transparent PNG master (optional upgrade) | N/A | LOW |

## Replacement Workflow
1. Place new high-resolution originals inside `assets-src/` (never inside `public/`).
2. Run `npm run optimize:images` (or add matching entries in `scripts/optimize-images.ts`).
3. Update `src`, `width`, `height`, `alt`, `isPlaceholder: false`, and remove `placeholderLabel` / stock creator credits in `app/content.ts`.
4. Run `npm run typecheck`, `npm run lint`, `npm run build`, and `node scripts/smoke-test.mjs`.
