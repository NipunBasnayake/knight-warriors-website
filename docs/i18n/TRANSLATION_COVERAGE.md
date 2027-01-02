# Translation Coverage Report — Phase 6

**Date:** 01 January 2027  
**Key Parity Check (`messages/en.json` vs `messages/si.json`):** **`333 / 333`** keys (**100%**, `0` missing in either locale).

| Route Group | English Routes | Sinhala Routes | Coverage |
|---|---:|---:|---|
| Homepage | `/` | `/si` | 100% (Hero, facts, values, all sections, CTA, footer) |
| About (incl. Vision, Mission, Values) | `/about` | `/si/about` | 100% |
| Programmes list + 6 detail pages | 7 routes | 7 routes (`/si/programmes/*`) | 100% |
| Coaches list + 2 profiles | 3 routes | 3 routes (`/si/coaches/*`) | 100% |
| Branches list + 7 detail pages | 8 routes | 8 routes (`/si/branches/*`) | 100% |
| Achievements + draft record | 2 routes | 2 routes (`/si/achievements/*`) | 100% (`verified-records` keeps `noindex`) |
| Events list + 3 sample events | 4 routes | 4 routes (`/si/events/*`) | 100% |
| Gallery list + 8 album pages + lightbox | 9 routes | 9 routes (`/si/gallery/*`) | 100% |
| Newsroom + draft article | 2 routes | 2 routes (`/si/news/*`) | 100% (`academy-note` keeps `noindex`) |
| Contact | `/contact` | `/si/contact` | 100% |
| Privacy Notice (draft) | `/privacy` | `/si/privacy` | 100% (flagged for legal review) |
| Branded 404 | `/does-not-exist` | `/si/does-not-exist` | 100% (`"That square is empty."` / `"එම කොටුව හිස්ය."`) |
| SEO Metadata (Titles, Desc, OG, `hreflang`, JSON-LD) | All 39 | All 39 | 100% |
| **Total Content Routes** | **39** | **39** | **78 / 78 (100%)** |
