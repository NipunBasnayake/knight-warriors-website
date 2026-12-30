# Knight Warriors Chess Academy — Content & Brand Readiness Report

**Date:** 30 December 2026  
**Owner:** Agent 03 (Content & Brand Readiness)  
**Verdict:** **BLOCKED FOR PUBLIC LAUNCH** (Honest & safe for private staging; requires academy content, photos, and legal approval before `ALLOW_INDEXING=true`).

## 1. Verified / Supplied Academy Facts (Clean & Accurate)

All core facts match `docs/CONTENT_SEED.md` and `docs/content-seed.json` with zero contradictions:
- Official name: `Knight Warriors Chess Academy`
- Established: `2015`
- Tagline: `A Living Reflection of Excellence in the Game of the Wise.`
- Primary area: `Puttalam District` *(note: Negombo is geographically in Gampaha District — confirm district wording per branch)*
- Main location: `Nattandiya`
- Training modes: `Physical`, `Online` · Languages: `Sinhala`, `English` · Registration: direct contact
- All 7 branches: `Nattandiya`, `Dankotuwa`, `Kirimatiyana`, `Botalegama`, `Mahawewa`, `Lunuwila`, `Negombo`
- Coaches (exact supplied credential wording, no Head Coach inferred, no FIDE IDs/ratings published):
  - `Hasantha Abeywardhana` — `Chess Coach` — `DI Fide, NSC - SLSCA`
  - `Nipun Basnayaka` — `Chess Coach` — `Level I CFSL, NSC - SLSCA`
- Contact channels: `+94 77 649 6570` (`wa.me/94776496570`), `+94 77 880 6029` (`wa.me/94778806029`), `chess.knightwarriors@gmail.com`

## 2. Privacy & Minor-Safety Audit

| Check | Status | Notes |
|---|---|---|
| No student personal information leaked | **PASS** | Zero names, ages, DOBs, schools, addresses, or ratings |
| No invented tournament wins/stats/testimonials | **PASS** | `/achievements` honestly shows no verified records published |
| Consent reminders present | **PASS** | Present on `/privacy`, `/gallery`, `/achievements/verified-records` |
| Social share OG image labelling | **RISK** | `stock-students-coaching.webp` has NO visible watermark when shared via WhatsApp/Facebook/X — replace before public launch |
| Written guardian consent register | **ACTION REQUIRED** | Maintain signed internal register before publishing any real minor photo or student name |

## 3. Working-Tree User Change Observed & Preserved

- In `app/[[...slug]]/page.tsx` (`Schedule` component), an uncommitted user edit removed `<span className="status-note">Sample schedule — confirm with academy</span>`. Per project rules, **this user edit was preserved untouched.**
- **Important launch note:** The schedule card (`4–10 January 2027`) still contains illustrative dates and `"Coach allocation, fees, exact venues and online times remain to be confirmed."` Confirm whether to restore the prominent `SAMPLE SCHEDULE — CONFIRM WITH ACADEMY` label for staging or replace with the official weekly timetable before public launch.

## 4. Brand & Copy Issues to Resolve Before Public Launch

1. **Internal/dev wording visible to public:** Footer `"Phase 1 public website · content-led and ready to grow"`; copy strings referencing `"content seed"`, `"Supplied training locations"`, `"supplied coaching team"`, `"content-model placeholder"`, `"fake enquiry success state"`, `"Phase 1 draft"`.
2. **SEO descriptions expose sample wording:** `getPageMeta()` descriptions contain `"(sample category)"`, `"sample event placeholder"`, `"supplied coach profile"`, `"draft privacy notice"`.
3. **Hero headline / OG description alignment:** Homepage hero renders `"A living reflection of excellence."`, while `app/layout.tsx` OG description & `WEBSITE_PLAN.md` use `"Think beyond the board."`.
4. **Values count mismatch:** Homepage shows 4 proposed values; `/about` shows 6.
5. **Static `සිං / EN` indicator:** Informational only (site copy is English-only); confirm visitors won't expect an interactive language switcher.
6. **Domain & social links unconfirmed:** `knightwarriors.lk` fallback must be verified against owned DNS; zero social links (`sameAs`) configured yet.
7. **Draft routes in `sitemap.ts`:** Only `achievements/verified-records` and `news/academy-note` are `noindex` today; sample programmes, sample events, placeholder albums, and draft `/privacy` remain listed in `sitemap.xml` (protected on staging by `ALLOW_INDEXING=false` fail-safe).
