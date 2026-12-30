# Knight Warriors Chess Academy — Accessibility & SEO Report

## 1. Accessibility Fixes & Verification

| Area | Baseline Finding | Remediation Applied | Status |
|---|---|---|---|
| **Landmarks** | `<h1>` & `<CTA>` outside `<main>` on 38 subpages | Moved `<main id="main-content">` into `SiteChrome` wrapping every page's primary content | FIXED (`39/39` verified) |
| **Skip Link** | Missing skip-to-content link | Added `.skip-link` targeting `#main-content` | FIXED |
| **Initial Focus** | `.mobile-toggle` stole focus on every mobile page load | Guarded with `wasOpenRef` in `Header` (`true → false` only) | FIXED (browser verified: `0` focus theft) |
| **Focus Contrast** | `#1C84C5` focus ring invisible (`1.00:1`) on `.cta-card`, `2.95:1` on navy | Added `#FFFFFF` `:focus-visible` outline overrides on dark & blue containers | FIXED |
| **WCAG AA Colour Contrast** | `2.95:1` (blue on navy), `3.10:1` (CTA copy), `3.94:1` (event-tag), `3.96:1` (footer-bottom), `4.07:1` (blue links/buttons), `4.36:1` (primary btn/active nav) | Added `--kw-blue-text: #156A9F`, `--kw-red-text: #C8121A`, `#A9D8F4` on dark `.achievement-band .text-link`, higher `.cta-copy p` & `.footer-bottom` opacity — brand palette intact | FIXED |
| **Gallery Lightbox Modal** | No Tab trap, no focus return, no arrow nav, no scroll lock, 8 idle listeners | Rebuilt as `GalleryGrid` with conditional `keydown` (`Escape`, `Tab`/`Shift+Tab`, `ArrowLeft`/`ArrowRight`), body scroll lock, focus return on close | FIXED *(minor note below)* |
| **Mobile Nav** | Missing `aria-current`, Escape/outside/resize close | Added `aria-current="page"`, red active bar, Escape/pointerdown/matchMedia close | FIXED (browser verified) |
| **Active Nav Indicator** | Color-only indication on desktop active nav link | Added bottom underline bar (`box-shadow: inset 0 -2px 0 var(--kw-red-text)`) | FIXED |
| **Heading Hierarchy** | Skipped `h1 → h3` on list/detail pages & `h2 → h4` in Footer | Changed card/schedule/footer headings to `<h2>` styled identically | FIXED |
| **Language Tagging** | Sinhala `සිං` lacked `lang="si"` | Wrapped in `<span lang="si">සිං</span>` | FIXED |
| **Decorative Initials** | Inconsistent `aria-label` across `.coach-avatar` views | Standardized `aria-hidden="true"` alongside visible coach name | FIXED |
| **Reduced Motion** | Instant hover transform jumps under `prefers-reduced-motion` | Added `transform: none !important` resets on hover states | FIXED |

**Minor Observation (Non-Blocking):** In `GalleryGrid`, if a user opens card 1 (`Achievements & Awards`), presses `→` to view card 2 (`Events & Tournaments`), and presses `Escape`, focus returns to **card 2** (the currently viewed album card) rather than card 1 (the original trigger). Focus is cleanly preserved inside the grid without dropping to `<body>`.

**Manual Screen-Reader Note:** Full NVDA/JAWS/VoiceOver narration testing was not performed during this automated/browser pass and is recommended prior to public launch.

## 2. SEO & Metadata Fixes & Verification

- **Unique Titles:** Fixed `generateMetadata` across all 5 collections (`programmes`, `coaches`, `branches`, `sampleEvents`, `albums`) + 404. `Duplicate title groups: 0` (down from 9 coach/branch pages doubling `"Knight Warriors Chess Academy | Knight Warriors Chess Academy"`).
- **Canonical URLs:** Added `alternates.canonical` on all 39 routes (`39/39` verified).
- **Open Graph & Twitter:** Added per-page `openGraph` (`title`, `description`, `url`, accurate `1600×1068` image dimensions) and `twitter` metadata.
- **Structured Data:** Added verified-facts-only `SportsOrganization` JSON-LD (escaping `<` to `\u003c`).
- **Draft Content Controls:** Marked draft-only routes (`/achievements/verified-records`, `/news/academy-note`) with `robots: { index: false, follow: true }` and excluded them from `sitemap.xml`. Added `ALLOW_INDEXING=false` staging opt-out in `app/layout.tsx` and `app/robots.ts`.
- **Internal Linking:** Eliminated all 4 orphaned routes (`Orphaned routes: 0`).
- **Before Launch Reminders:**
  1. Replace stock placeholder OG image & alt text (`"Stock photo placeholder — chess coaching"`) with an approved academy photograph.
  2. Set `ALLOW_INDEXING=false` on staging/preview deployments.
  3. Confirm legal review of `/privacy` and official copy for sample programmes/events before removing draft labels.
