# Knight Warriors Chess Academy — Responsive Test Report

**Audit Method:** Breakpoint CSS/geometry inspection across `320px–1920px` + live Chromium verification at `1440×900`, `1024×768`, `768×1024`, `375×812`, and `320×700`.

> **Testing Coverage Note:** Real Chromium screenshots and DOM measurements were executed at `1440×900`, `1024×768`, `768×1024`, `375×812`, and `320×700`. Intermediate widths (`360`, `390`, `430`, `820`, `1280`, `1920`) were audited via CSS breakpoint rules and layout calculations rather than tested on physical mobile/iOS/Safari hardware.

## 1. Breakpoint Verification Matrix

| Viewport | Method | Horizontal Overflow | Navigation | Key Layout Result |
|---|---|---|---|---|
| `320×700` | Live Chromium + CSS | **None** (`305px / 320px` on `/`, `/gallery`, `/contact`) | Mobile drawer (`<=960px`), `44×44` toggle | Hero/about pills & `2015` stamp clear; `/contact` email wraps cleanly |
| `360px` | CSS Audit | None (`overflow-x: clip`) | Mobile drawer | Same fluid single-column stack as `320–440px` |
| `375×812` | Live Chromium + CSS | **None** (`360px / 375px`) | Mobile drawer, red left bar on active page, Escape restores focus | No unwanted initial focus on `.mobile-toggle` |
| `390px` | CSS Audit | None | Mobile drawer | Clean single-column rhythm |
| `430px` | CSS Audit | None | Mobile drawer | Clean single-column rhythm |
| `768×1024` | Live Chromium + CSS | **None** (`753px / 768px`) | Mobile drawer *(moved from `760px` → `960px`)* | 2-col grids & clean 2-col branches (`342.5px` wide cards) |
| `820px` | CSS Audit | None | Mobile drawer (`<=960px`) | Zero nav crowding, full Enquire CTA inside drawer |
| `1024×768` | Live Chromium + CSS | **None** (`1009px / 1024px`) | Desktop nav + `Enquire now` button visible, single row | Clean 2-col grids, stacked `.branch-layout` (`470.5px` branch cards) |
| `1280px` | CSS Audit | None | Full desktop nav + language + CTA | Full 3-col grids, 2-col `.branch-layout` |
| `1440×900` | Live Chromium + CSS | **None** | Full desktop nav + language + CTA | Zero overlaps across Hero, About, Achievements, Events, Gallery, Footer |
| `1920px` | CSS Audit | None | Full desktop nav (`1200px` centered container) | Full-bleed navy/paper bands span cleanly |

## 2. Responsive Defects Fixed

1. **Header CTA & crowding gap (`761–1080px`):** Moved mobile drawer switch to `@media (max-width: 960px)` so `768px` & `820px` get a clean drawer with CTA, while `1024px` keeps full desktop nav **and** the `Enquire now` button visible on one row.
2. **Crushed `.branch-card` text (`768px–900px`):** Stacked `.branch-layout` to `1fr` at `@media (max-width: 1024px)`.
3. **Missing 2-col tablet grids:** Added `grid-template-columns: repeat(2, 1fr)` for `.program-grid`, `.event-grid`, `.album-grid` at `@media (max-width: 1024px)`.
4. **Hero & About badge overlaps:** Repositioned `.stock-label` pills to the top edges (`top: 10–18px`) so secondary photos and `.about-caption` never occlude labels.
5. **`.gallery-grid` row mismatch (`<=440px`):** Changed `grid-template-rows: 210px 160px 160px 160px` (4 rows for 5 items) to `grid-template-rows: 210px; grid-auto-rows: 160px;`.
6. **Footer orphan grid cells:** Spanned `.footer-grid > :first-child` across full width on tablet (`<=1080px`) and mobile (`<=760px`).
7. **`.about-visual::before` edge protrusion & `.empty-panel` / email overflow at `320px`:** Added `overflow-x: clip` on `.section`, `left: -12px` mobile offset, `padding: 28px 22px` on mobile `.empty-panel`, and `overflow-wrap: anywhere` on `.detail-aside li`.
8. **Touch targets:** Raised `.nav-links a`, `.text-link`, `.mobile-nav a`, and mobile `.detail-aside li a` / `footer li a` / `.album-detail-link` to `>=44px` height.
