# Knight Warriors Chess Academy — Website Design Kit

This folder is the first design and implementation handoff for the Knight Warriors public website. It is deliberately a **Phase 1 public-site concept**, not the LMS implementation.

## Included

- `preview.html` — responsive homepage concept with the proposed visual language and temporary stock-photo URLs.
- `public/images/knight-warriors-logo.webp` — the academy logo supplied in this conversation.
- `docs/DESIGN_SYSTEM.md` — colour palette, typography, layout rules and art direction.
- `docs/WEBSITE_PLAN.md` — sitemap, page sections and content model.
- `docs/MOTION_SPEC.md` — animation and interaction direction.
- `docs/CONTENT_SEED.md` and `docs/content-seed.json` — supplied academy details plus clearly labelled sample content.
- `docs/ASSET_MANIFEST.md` and `docs/ASSET_MANIFEST.json` — stock-image sources, creator credits, licence references and placement recommendations.
- `scripts/download-placeholder-images.sh` — attempts to fetch the selected stock placeholders in an internet-enabled environment.
- `docs/CODEX_HANDOFF.md` — implementation instructions for Codex.
- `styles/theme.css` — reusable CSS design tokens and starter primitives.

## Preview

Open `preview.html` in a browser. It uses remote stock-image URLs, so the computer opening it needs internet access. The photos are visibly marked as stock placeholders and do **not** depict Knight Warriors Academy or its members.

## Important content rule

Use supplied academy details as the source of truth. Any item labelled `SAMPLE`, `PLACEHOLDER`, `DRAFT` or `TO CONFIRM` must remain visibly marked in development and must not be presented as an announced real event, confirmed timetable, verified result, official statement or real academy photograph.

## Recommended first implementation

Build the responsive public website first. Use structured local content data initially so the site can launch without waiting for the full LMS. Add the CMS and LMS as later phases without mixing student-facing/private data into public pages.
