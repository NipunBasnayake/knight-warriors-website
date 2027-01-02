# i18n Implementation Plan — Knight Warriors Chess Academy

**Date:** 01 January 2027  
**Branch:** `dev` (HEAD `50e9bba`)  
**Target Locales:** English `en` (`en-LK`, default, unprefixed) · Sinhala `si` (`si-LK`, prefixed `/si`)  
**Library:** `next-intl@4.17.5` (explicit peer support for Next.js `^16.0.0` & React `^19.0.0`)

## Stage Breakdown

- **Stage A — Source Audit:** Verified `app/[[...slug]]/page.tsx` (39 content routes), `app/content.ts`, `app/layout.tsx`, `app/components.tsx`, `app/client-components.tsx`, `app/motion.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`, `next.config.mjs`. Preserved all Motion animations, security headers, CSP-Report-Only, `ALLOW_INDEXING` fail-safe, and `VERCEL_ENV === 'preview'` lock.
- **Stage B — Architecture:** `app/[locale]/` + `app/i18n/{routing,request,navigation}.ts` + root `proxy.ts` (`localePrefix: 'as-needed'`, `localeDetection: false`) + `messages/{en,si}.json`. Zero browser/IP auto-redirects.
- **Stage C — Foundation:** Install `next-intl`, wrap `next.config.mjs` with `createNextIntlPlugin('./app/i18n/request.ts')`, configure `proxy.ts`, move layout & catch-all page under `app/[locale]/` with `setRequestLocale(locale)` and `dynamicParams = false`.
- **Stage D — Content Translation:** Author natural, polite, modern Sri Lankan Sinhala (`ඔබ` register, zero robotic word-for-word phrasing) across every UI label, page, structured item, alt text, metadata title/description, privacy draft, and 404 page.
- **Stage E — Language Selector & UI:** Add accessible `EN | සිංහල` route-preserving language switcher in Desktop Header, Mobile Drawer, and Footer (keeping current page when switching locales).
- **Stage F — Localized SEO:** Self-referencing canonical URLs, `og:locale` (`en_LK`/`si_LK`), reciprocal `hreflang` (`en-LK`, `si-LK`, `x-default`), localized `SportsOrganization` JSON-LD, bilingual `sitemap.xml` with `alternates.languages`, fail-safe staging `noindex` preserved.
- **Stage G — QA:** `typecheck`, `lint`, `npm audit`, `build` (all 78 content routes + meta routes), automated bilingual smoke test, live Chromium verification across `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×700` covering Sinhala shaping, wrapping, language switching, lightbox, mobile menu, and 404s.
- **Stage H — Documentation:** Complete all 7 `docs/i18n/` reports.
