# Codex Implementation Handoff — Knight Warriors Chess Academy

You are implementing the **Phase 1 public website** for Knight Warriors Chess Academy. Follow this design and content plan closely. The user will replace stock photos and confirm sample details later, so build content data in a way that makes replacement easy.

## 1. Start by inspecting, not assuming

1. Inspect the current repository, package manager, existing routes, framework and conventions.
2. If a project already exists, preserve its architecture and reuse the current stack where reasonable. Do not delete/recreate it just to match a preferred stack.
3. If the target directory is empty, initialize a modern Next.js App Router + React + TypeScript + Tailwind project.
4. Report what exists before changing configuration. Preserve the user-supplied logo at `public/images/knight-warriors-logo.webp`.
5. Do not access or alter unrelated repositories or folders.

## 2. Visual direction

Read these files first:

- `docs/DESIGN_SYSTEM.md`
- `docs/WEBSITE_PLAN.md`
- `docs/MOTION_SPEC.md`
- `docs/CONTENT_SEED.md`
- `docs/ASSET_MANIFEST.md`

Use the visual concept “The Knight's Path”: editorial, premium, human-made, photo-led, with custom curved SVG motifs, navy/blue/red identity, asymmetrical image layouts and restrained motion.

Brand colours sampled from the provided logo:

- Navy `#193662`
- Blue `#1C84C5`
- Red `#EE1B24`
- Steel `#9CA0A4`
- White `#FFFFFF`

Use Manrope for English and Noto Sans Sinhala for Sinhala, with robust fallbacks. Keep all main UI layouts responsive from 320 px through wide desktop.

## 3. Build Phase 1 pages

Implement the public routes in the website plan:

- Home
- About
- Programmes + programme detail
- Coaches + coach profile
- Branches + branch detail
- Achievements + achievement detail
- Events + event detail / past events
- Gallery + album detail
- News + article detail (basic content model and page)
- Contact
- Privacy placeholder page/draft

The homepage should follow the exact content hierarchy in `docs/WEBSITE_PLAN.md`. The `preview.html` is an additional visual reference for the first viewport, curves, colours and responsive feel; it is a static concept and does not replace the full application.

## 4. Content architecture

Create typed local content data (or equivalent) under a dedicated location such as `src/content/` or `src/data/` so Phase 1 can launch without a CMS. Avoid duplicating content directly in React components.

Create types/interfaces for:

- Academy profile and contact details.
- Programme.
- Coach.
- Branch and class session.
- Event/tournament.
- Achievement.
- Gallery album/media item.
- News/article.

Every content entry must support draft/published state where appropriate. Image metadata must support `isPlaceholder`, `creator`, `sourceUrl`, `licenseName`, `consentStatus` and alt text.

## 5. Academy facts to use

Use only these supplied values as confirmed:

- Academy: Knight Warriors Chess Academy.
- Established: 2015.
- Tagline: “A Living Reflection of Excellence in the Game of the Wise.”
- Primary operating area: Puttalam District.
- Main location: Nattandiya.
- Branch names: Nattandiya, Dankotuwa, Kirimatiyana, Botalegama, Mahawewa, Lunuwila, Negombo.
- Coaches: Hasantha Abeywardhana and Nipun Basnayaka.
- Hasantha credential wording supplied: `DI Fide, NSC - SLSCA`.
- Nipun credential wording supplied: `Level I CFSL, NSC - SLSCA`.
- Phone/WhatsApp: `+94 77 649 6570` and `+94 77 880 6029`.
- Email: `chess.knightwarriors@gmail.com`.
- Training: physical and online.
- Teaching languages: Sinhala and English.
- Registration: contact the academy.

Do not invent head-coach labels, biographies, addresses, exact fees, class levels that are confirmed official courses, FIDE IDs or ratings. FIDE IDs/ratings are explicitly not needed.

## 6. Sample data rules

The academy asked to proceed using sample items while missing details are being collected. Use samples only if visually and programmatically marked as sample/draft:

- Programme names in `CONTENT_SEED.md` are proposed placeholders.
- Sample weekly timetable: 4–10 January 2027, two hours per branch, as in `WEBSITE_PLAN.md`. Prominently display “SAMPLE SCHEDULE — CONFIRM WITH ACADEMY”.
- Sample event cards: “Junior Chess Championship”, “Chess Training Workshop”, “Online Practice Arena”; dates/venues “To be announced”; always show “SAMPLE EVENT” in preview data.
- Do not invent fees, testimonials, student counts, awards, tournament victories, contact persons or map pins.
- Do not present search-indexed tournament affiliation as a verified win or final placement.

## 7. Download and manage the stock placeholders

Use the exact source and download URLs from `docs/ASSET_MANIFEST.md`.

1. Download originals into `public/images/placeholders/` with the suggested names.
2. Generate local WebP versions at practical dimensions/sizes for hero, cards and thumbnails.
3. Store creator, source URL, licence and `isPlaceholder: true` metadata alongside each asset.
4. Add an unmistakable badge or preview-state marker reading “STOCK PHOTO — REPLACE” to any preview or admin-managed image that is temporary.
5. Do not use these images as actual portraits of Hasantha or Nipun, or as evidence of real academy events/achievements.
6. Do not ship third-party hotlinks if local downloads work. If an image cannot be fetched, keep a local neutral SVG/photo placeholder and log the failed asset; do not silently substitute another image.

Review the current Pexels and Unsplash licence pages linked in the manifest before deployment.

## 8. Motion and interaction requirements

Use Motion for React (or the project's existing animation library) for:

- Small hero text/photo entrance sequence.
- Section reveal on entry.
- Subtle card hover/press feedback.
- Gallery image reveal and accessible lightbox.
- One-time custom SVG knight-path line draw.

Use CSS/SVG for the custom curves and section wave. Keep transitions mostly 160–750 ms. Use opacity/transform; avoid layout animation, parallax overload, cursor-follow effects, random floating particles and endless marquees. Respect `prefers-reduced-motion` and do not make information motion-dependent.

## 9. Responsive and accessibility

Test at 320, 375, 480, 768, 1024, 1366 and 1440 px.

- Mobile-first and no horizontal overflow.
- Keyboard-accessible navigation and gallery.
- Visible focus ring.
- Semantic headings, landmarks and buttons.
- Descriptive alt text for meaningful images.
- Touch targets at least 44 px where practical.
- Sinhala font rendering and wrapping checked.
- Timetable converts to stacked cards on small screens.
- Reduced-motion mode checked.

## 10. SEO and technical quality

- Add page-specific metadata/title/description.
- Generate sitemap and robots rules.
- Add Open Graph/Twitter metadata and preview image.
- Use canonical URLs when deployment domain is known.
- Use local optimized responsive images with width/height or aspect ratio to reduce layout shift.
- Ensure mobile performance and Core Web Vitals are checked.
- Add analytics only after the academy chooses a provider and consent/privacy requirements are addressed.

## 11. Phase boundaries

Do not implement the full LMS in Phase 1. Do not add private student accounts or sensitive child information to the public website.

Phase 1 can include the visible “Student Portal / Coming Later” navigation only if clearly labelled and not presented as a functional login.

Phase 2 will add CMS/academy operations. Phase 3 will add student, parent/guardian, coach and admin LMS functionality.

## 12. Final delivery report

When finished, report:

- Routes/pages implemented.
- Components and data structure.
- Assets downloaded and those that failed.
- Placeholder/sample items that still require confirmation.
- Responsive/accessibility checks performed.
- Test, lint, typecheck and build results.
- How the academy can replace each photo and edit content later.

Do not claim that real academy content has been verified where only sample data has been used.
