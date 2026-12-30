# Live Staging QA Report (Agent 6)

**Date:** 31 December 2026  
**Deployment Status:** **NOT YET DEPLOYED** — awaiting explicit user authorization to commit/push `dev` and connect/deploy to Vercel Preview.  
**Live Staging URL:** *(Pending authorized Preview deployment — no URL fabricated.)*

## 1. Local Pre-Deployment Baseline (Completed & Passed)

| Check | Command / Tool | Result |
|---|---|---|
| TypeScript | `npm run typecheck` | **PASS** (`0` errors) |
| ESLint | `npm run lint` | **PASS** (`0` errors, `0` warnings) |
| Production Dependency Audit | `npm audit --omit=dev --audit-level=high` | **PASS** (`0` vulnerabilities) |
| Image Optimizer | `npm run optimize:images` (`sharp@0.35.6`) | **PASS** (`0` errors) |
| Production Build | `npm run build` (Turbopack) | **PASS** (`46/46` static pages) |
| Staging Smoke Test | `node scripts/smoke-test.mjs --expect-indexing=false` | **PASS** (`39/39` valid, `14/14` 404s, `7/7` assets, `0` failures) |
| Preview Env Simulation | `VERCEL_ENV=preview`, `VERCEL_BRANCH_URL=kw-git-dev.vercel.app`, `ALLOW_INDEXING=true` | **PASS** (`Disallow: /`, `noindex, nofollow`, zero `knightwarriors.lk` leakage, `0` failures) |
| Local Edge-Routing Cases | Trailing slashes, query strings, URL encoding, uppercase, `/favicon.ico`, assets | **PASS** (see `VERCEL_ROUTING_AND_REFRESH_AUDIT.md`) |

## 2. Live Vercel Preview QA Checklist (Execute Immediately After Deployment)

Once the actual `https://*.vercel.app` Preview URL is available, run and record results here:
- [ ] Direct HTTP status & content check on all **39** valid routes (`200`) + **14** invalid/extra-segment/uppercase routes (`404` branded)
- [ ] Trailing-slash `308` strip checks (`/about/`, `/gallery/`, `/programmes/beginner-chess-programme/`)
- [ ] Hard browser refresh on nested routes (`/gallery`, `/programmes/beginner-chess-programme`, `/coaches/hasantha-abeywardhana`, `/branches/negombo`, `/events/junior-chess-championship`, `/gallery/training-sessions`)
- [ ] Navigation, mobile menu (`Escape` close, active indicator), `/gallery` lightbox (`ArrowRight`, `Escape`), `/contact` (`tel:`, `mailto:`, `wa.me`)
- [ ] Responsive viewports: `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×700`
- [ ] Browser console errors, hydration errors, CSP Report-Only violations (unauthenticated view), failed network requests, fonts & WebP images
- [ ] Response headers (`X-Robots-Tag: noindex`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy-Report-Only`, `/images/*` `Cache-Control`, no `X-Powered-By`)
