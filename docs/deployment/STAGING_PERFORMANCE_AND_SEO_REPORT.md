# Staging Performance & SEO Report (Agent 7)

**Date:** 31 December 2026  
**Live Lighthouse Status:** **PENDING AUTHORIZED VERCEL PREVIEW DEPLOYMENT** (no scores fabricated).

## 1. Local Performance & SEO Baseline Verified

- **Images (`public/images/`):** Total payload `517,742 B` (`431,846 B` active UI-rendered; `9.51 MB` raw `.jpg` originals safely relocated outside `public/`). All active images use exact intrinsic `width`/`height` for CLS protection and non-immutable `Cache-Control: public, max-age=86400, stale-while-revalidate=604800`.
- **Fonts:** Self-hosted `Manrope` and `Noto_Sans_Sinhala` via `next/font/google` (`display: 'swap'`); zero runtime third-party font requests.
- **Metadata & Structured Data:** Unique titles (`0` duplicates), meta descriptions, canonical URLs, Open Graph/Twitter cards, and verified-facts `SportsOrganization` JSON-LD verified across all 39 routes.
- **Staging Indexing Protection:** Verified `robots.txt` outputs `Disallow: /` (no `Sitemap:` line) and all 39 routes emit `noindex` on Preview (`VERCEL_ENV=preview` forces `allowIndexing = false` even if `ALLOW_INDEXING=true`).
- **Preview Canonical / OG Origin:** `app/content.ts` now derives `https://${VERCEL_BRANCH_URL || VERCEL_URL}` on Vercel Preview when `NEXT_PUBLIC_SITE_URL` is unset — preventing leakage of the unconfirmed `https://knightwarriors.lk` fallback.

## 2. Live Lighthouse Checklist (Run on Actual HTTPS Preview URL)

Capture both **Mobile** and **Desktop** once deployed:
- [ ] Performance score
- [ ] Accessibility score
- [ ] Best Practices score
- [ ] SEO score *(note: `noindex` intentionally lowers SEO score on staging — expected!)*
- [ ] Largest Contentful Paint (LCP) *(check `.hero-art` `opacity: 0` fade-in impact)*
- [ ] Cumulative Layout Shift (CLS)
- [ ] Total Blocking Time (TBT)
