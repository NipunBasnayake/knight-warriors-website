# Knight Warriors Chess Academy — Content Replacement Checklist

| ID | Priority | Section / Item | Affected Route(s) | Current State | Required Academy Input | Status |
|---|---|---|---|---|---|---|
| CR-01 | **BLOCKER** | OG / Twitter preview image | All 39 pages | Unbadged stock children (`stock-students-coaching.webp`) | Branded `1200×630` OG graphic with logo & tagline | OPEN |
| CR-02 | **BLOCKER** | 4 stock photos | `/`, `/about`, `/events`, `/gallery` | Pexels placeholders (`STOCK PHOTO — REPLACE`) | Approved academy photography + guardian consent | OPEN |
| CR-03 | **BLOCKER** | 2 failed-download SVGs | `/`, `/events/online-practice-arena`, `/gallery/*` | Unsplash 401 fallback SVGs | Real academy/board photos | OPEN |
| CR-04 | **BLOCKER** | Privacy notice | `/privacy` | `Draft — legal review required` | Legal/PDPA review: controller, retention, enquiry terms, effective date | OPEN |
| CR-05 | **BLOCKER** | Internal/dev UI & meta copy | Footer, `page.tsx`, `getPageMeta()` | `"Phase 1"`, `"content seed"`, `"sample category"`, etc. | Polished public brand copy & meta descriptions | OPEN |
| CR-06 | **BLOCKER** | Production domain | `NEXT_PUBLIC_SITE_URL`, `ALLOW_INDEXING` | Unconfirmed fallback `https://knightwarriors.lk` | Confirmed owned HTTPS domain | OPEN |
| CR-07 | **BLOCKER** | Weekly timetable | `/`, `/branches` | Illustrative week `4–10 Jan 2027` *(note: top amber pill removed in user working tree)* | Confirmed weekly schedule per branch + online + restore sample label if staging | OPEN |
| CR-08 | **BLOCKER** | 6 sample programmes | `/`, `/programmes`, `/programmes/[slug]` | `Sample programme` placeholders | Approved names, syllabus, age guidance, format, fee policy | OPEN |
| CR-09 | **BLOCKER** | 3 sample events | `/`, `/events`, `/events/[slug]` | `Sample event` TBA cards | Real events OR honest empty state (remove sample slugs from sitemap) | OPEN |
| CR-10 | HIGH | Vision, Mission & Values | `/`, `/about` | Draft text (4 values on Home, 6 on About) | Formal academy approval & consistent count | OPEN |
| CR-11 | HIGH | Coach portraits & bios | `/`, `/coaches`, `/coaches/[slug]` | Monograms (`HA`, `NB`), placeholder bios, `"DI Fide"` casing | Approved portraits, bios, specialisms, exact cert wording | OPEN |
| CR-12 | HIGH | 7 branch details | `/branches`, `/branches/[slug]` | Names only | Street address, district (confirm Negombo/Gampaha), map pin, contact | OPEN |
| CR-13 | HIGH | 8 gallery albums | `/`, `/gallery`, `/gallery/[slug]` | Single duplicated stock/SVG per album | Approved dated academy photos + consent register | OPEN |
| CR-14 | HIGH | Minor consent register | Operational (offline) | Rules documented only | Signed parent/guardian consent archive before publishing minor photos | OPEN |
| CR-15 | MEDIUM | Achievements archive | `/achievements`, `/achievements/verified-records` | Empty state + `noindex` draft route | Verified records with official evidence & consent (or hide draft link) | OPEN |
| CR-16 | MEDIUM | Newsroom | `/news`, `/news/academy-note` | Empty state + `noindex` draft route | First approved article (or hide draft link) | OPEN |
| CR-17 | MEDIUM | Hero/OG copy alignment | `/`, `app/layout.tsx` | Hero vs OG tagline mismatch | Single approved headline & subcopy | OPEN |
| CR-18 | MEDIUM | Contact labels & hours | `/contact`, Footer | Generic `WhatsApp 1` / `WhatsApp 2` | Clarified labels & response hours | OPEN |
| CR-19 | LOW | Social links & JSON-LD | Footer, `app/layout.tsx` | No `sameAs`, `streetAddress`, `logo` | Official social URLs & main branch address | OPEN |
| CR-20 | LOW | Post-2015 milestones | `/about`, `/gallery/our-journey-since-2015` | Only `2015` supplied | Verified academy history milestones | OPEN |
| CR-21 | LOW | `සිං / EN` clarity | Header | Non-interactive static span | Confirm wording or schedule Sinhala i18n phase | OPEN |
| CR-22 | LOW | Seed consolidation | `app/content.ts`, `docs/content-seed.json` | Minor structural drift | Unify ahead of Phase 2 CMS | OPEN |
