# Knight Warriors Chess Academy — Visual Design System

## 1. Creative direction

**Design concept: “The Knight's Path”**

A premium, editorial sports-academy identity that feels crafted by a human designer: confident typography, generous white space, asymmetrical photo compositions, custom curved section transitions, fine chess-inspired linework and a restrained navy/blue/red colour story.

The site must feel like a real academy with an active community—not a generic school template, e-commerce theme or AI-generated landing-page pattern.

### Core design principles

1. **Human first:** real approved photos of coaches, students, classes and tournaments should eventually replace every stock image.
2. **Editorial composition:** use a few strong, asymmetric layouts instead of repeating the same three-card section everywhere.
3. **Chess as a visual language:** board grids, knight-move geometry, coordinates, move-path curves and subtle piece silhouettes may appear as decorative details.
4. **Warm restraint:** use curves and motion to add character, not constant movement or visual noise.
5. **Trust and clarity:** make programmes, coaches, branches, schedules and contact options easy to find.
6. **Content truth:** do not publish invented student totals, tournament victories, testimonials, event dates, class fees or branch addresses.

## 2. Palette extracted from the supplied logo

The dominant logo pixels were sampled from the supplied 2000 × 2000 WEBP. These are the base brand colours:

| Token | Hex | Role |
|---|---|---|
| `--kw-navy` | `#193662` | Main brand colour, headings, dark hero/footer |
| `--kw-blue` | `#1C84C5` | Secondary brand colour, links, highlights |
| `--kw-red` | `#EE1B24` | Primary CTA, small emphasis, active states |
| `--kw-steel` | `#9CA0A4` | Neutral illustrations, secondary details |
| `--kw-white` | `#FFFFFF` | Main light surface |

Supporting UI neutrals (design additions, not sampled logo colours):

| Token | Hex | Role |
|---|---|---|
| `--kw-ink` | `#111B2B` | Body text on light surfaces |
| `--kw-muted` | `#687386` | Secondary copy |
| `--kw-paper` | `#F7F8FA` | Soft section background |
| `--kw-line` | `#E5E9EF` | Borders and separators |
| `--kw-deep` | `#101F38` | Footer / deepest navy |
| `--kw-blue-soft` | `#EAF5FC` | Pale blue icon surfaces |
| `--kw-red-soft` | `#FFF0F0` | Pale red labels |

### Colour usage guidance

- Build most pages on white and soft paper backgrounds.
- Use navy for large brand moments: hero, footer, headings, dark feature panels.
- Use blue for secondary actions, links, data highlights and small graphic accents.
- Reserve red for the main CTA, active navigation indicator, small labels and key moments. Do not turn every button or heading red.
- Steel grey is a supporting neutral, not a large text colour on white.
- Check WCAG contrast for all real text; brand colours may need darker/lighter accessible variants for small text.

Suggested visual balance: roughly 55% light neutral, 30% navy/deep navy, 10% blue and 5% red. Treat this as a design heuristic, not a strict measurement.

## 3. Typography

- English display and UI: **Manrope** (700–800 for display, 500–700 for UI).
- Sinhala: **Noto Sans Sinhala** (400–700). Do not fake Sinhala with a Latin font.
- Use a sensible system fallback if web fonts fail.
- Display headings should be large, tight and editorial; avoid all-caps body copy.
- The academy name may remain all caps in the logo lockup.
- Keep paragraph line length around 55–75 characters on desktop.

Suggested scale:

| Role | Desktop | Mobile |
|---|---:|---:|
| Hero H1 | 68–84 px | 44–52 px |
| Section H2 | 42–54 px | 32–38 px |
| Card H3 | 18–22 px | 17–19 px |
| Body | 14–16 px | 14–16 px |
| Eyebrow / labels | 10–12 px | 10–11 px |

## 4. Shape language and artistic curves

The visual signature is a combination of controlled geometry and organic curves:

- Use an oversized asymmetric curved mask for selected hero or editorial photographs (not every image).
- Create section transitions with custom SVG wave paths, preferably hand-tuned Bézier paths rather than generic identical waves.
- Use fine, low-contrast arcs and irregular circular outlines as background decoration.
- Add an occasional knight-move path: a curved/dotted line that turns twice, with two or three square markers.
- Use one distinctive corner treatment on feature panels, such as a 24 px radius with one extended 70–110 px curve/corner.
- Use small angled photo captions or overlapping labels sparingly.
- Avoid excessive blob shapes, liquid gradients, thick outlines, glowing effects and random floating circles.

### Signature motif ideas

1. **Knight's path:** thin curved line crossing two board squares with a small red origin marker and blue destination marker.
2. **Board echo:** a 6–8% opacity chessboard grid used behind a title or dark feature panel.
3. **The arc:** a large partial oval/curve behind a photograph, referencing the horse/helmet silhouette in the logo.
4. **Move marker:** a small red dot paired with a blue line at section eyebrow labels.

## 5. Components and layout

- Content max-width: 1180–1240 px.
- Main desktop gutters: 48–64 px; tablet: 28–36 px; mobile: 16–20 px.
- Section vertical spacing: 88–112 px desktop, 64–80 px mobile.
- Buttons: pill shape, 48–54 px minimum height, strong visible focus ring.
- Cards: 18–24 px corner radius; use borders before heavy shadows.
- Photo corners: vary deliberately—rounded rectangle, large arch, asymmetric mask—not every card in the same rounded rectangle.
- Use 12-column grid or CSS grid with strong alignment; keep visual rhythm consistent.
- Use lucide icons sparingly; the logo and chess glyphs should remain the strongest visual marks.

## 6. Photo direction

Preferred academy photography once supplied:

- Documentary, natural-light images of real students concentrating, coaches explaining a position, group learning, tournaments and award moments.
- Mix wide environmental photographs with close-up chessboard details and expressive candid portraits.
- Avoid overly polished staged stock-photo aesthetics.
- Keep student identities and personal information protected; use only images the academy is authorized to publish, with guardian consent when required.
- Use consistent crops and image focal points; never stretch an image.

Temporary stock photos are for layout only. Every temporary image must have a `STOCK PLACEHOLDER — REPLACE` label in the preview/admin content model and must not be mistaken for an academy member or event.

## 7. Responsive behaviour

Breakpoints to start with:

- Small mobile: 320–479 px
- Large mobile: 480–767 px
- Tablet: 768–1023 px
- Laptop: 1024–1439 px
- Wide desktop: 1440 px and above

Key behaviour:

- Desktop navigation becomes a compact, accessible mobile drawer/menu.
- Hero shifts from two columns to a stacked layout; keep text before the photo on mobile.
- Programme cards: 3 columns desktop, 2 tablet, 1 narrow mobile.
- Gallery: varied masonry/editorial grid desktop, 2-column tablet/mobile where image detail remains legible.
- Branch timetable becomes vertical session cards on narrow mobile; never force a tiny horizontal table.
- Coach profiles stack portrait/initial block above or beside text according to width.
- Buttons and touch targets should generally be at least 44 × 44 px.
- Avoid horizontal overflow at 320 px.

## 8. Accessibility and performance

- Respect `prefers-reduced-motion` and provide a no-motion experience.
- All nav items, controls, cards and lightboxes must be keyboard accessible.
- Use visible focus indicators and semantic headings.
- Provide descriptive alt text for meaningful photos; decorative SVGs should be `aria-hidden`.
- Lazy-load below-the-fold images; prioritize the hero image.
- Use responsive image sizes and modern formats (WebP/AVIF) for local production assets.
- Do not lazy-load the logo or primary LCP image in a way that delays initial render.
- Keep motion transform/opacity-based; avoid animating layout properties.
