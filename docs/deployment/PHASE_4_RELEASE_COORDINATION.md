# Phase 4 — Release Coordination & Decision Log

**Date:** 31 December 2026  
**Project:** Knight Warriors Chess Academy (`D:\Projects\knight-warriors-website`)  
**Git Remote:** `origin` (`https://github.com/NipunBasnayake/knight-warriors-website.git`)  
**Current Branch:** `dev` at commit `ff5a035` (`chore: prepare website for production staging`)  
**Production Branch:** `main` at commit `3f80801` (`Initial commit`) — **NOT touched**  
**Pre-Existing User Modifications at Start:** None (clean working tree; earlier Phase 1–3 changes and `AGENTS.md` were already committed in `ff5a035`).

## 1. Phase 4 Status Separation

| Stage | Status | Notes |
|---|---|---|
| **Local Pre-Deployment Validation** | **PASSED** | `typecheck`, `lint`, `npm audit --omit=dev --audit-level=high`, `optimize:images`, `build` (`46/46`), `smoke-test.mjs`, edge routing tests, and Preview simulation all passed (`0` failures) |
| **Remote Vercel Preview Deployment** | **PENDING USER AUTHORIZATION** | Not yet pushed or deployed; awaiting explicit approval for commit/push/Vercel connection |
| **Live Staging QA (Actual Vercel URL)** | **NOT YET EXECUTED** | Blocked until an authorized Vercel Preview URL exists |
| **Production Deployment / DNS / Domain** | **NOT AUTHORIZED** | Strictly excluded from Phase 4 |

## 2. Deployment Decision Log

| # | Decision | Rationale | Approved / Status |
|---|---|---|---|
| D-01 | Deploy **`dev`** as **Vercel Preview**, keep **`main`** untouched | `dev` contains all Phase 1–3 code (`ff5a035`); `main` is still `3f80801`. No Production deploy authorized. | Recommended — awaiting user confirmation |
| D-02 | Do **NOT** create `vercel.json` | Next.js 16 App Router + `next.config.mjs` handle routing, 404s, trailing slashes, and all headers natively via Vercel's adapter. | Confirmed by Agents 2 & 4 |
| D-03 | Keep `images: { unoptimized: true }` | Assets are pre-optimized locally via `sharp@0.35.6`; zero runtime optimizer overhead/surface. | Preserved from Phase 3 |
| D-04 | Keep `ALLOW_INDEXING=false` in Vercel Preview (and Production pre-launch) | Prevents staging/draft content from being indexed. | Confirmed by Agents 3 & 5 |
| D-05 | Harden `app/content.ts` with `VERCEL_ENV === 'preview'` origin fallback & indexing lock | Eliminates silent `https://knightwarriors.lk` leakage on Preview URLs and blocks accidental `ALLOW_INDEXING=true` on Preview. | Applied locally (uncommitted) — awaiting approval to commit & push |
| D-06 | Defer `CSP` promotion & custom-domain `HSTS` | Inspect live staging `CSP-Report-Only` first; never enable HSTS preload on an unverified domain. | Confirmed by Agent 5 |
| D-07 | Do **NOT** install global Vercel CLI unprompted | User will authorize account/repo connection cleanly in Vercel Dashboard (or approve `npx vercel`). | Active safeguard |

## 3. Safe Next Sequence (Pending User Approval)

1. User reviews and approves committing `app/content.ts` + `docs/deployment/*` on `dev` and pushing to `origin/dev`.
2. User connects `NipunBasnayake/knight-warriors-website` to Vercel (Production Branch = `main`, Root = `.`, Framework = Next.js, Node = `24.x`).
3. Configure Vercel **Preview** env vars (`ALLOW_INDEXING=false`), enable **Vercel Deployment Protection** (Standard Protection / Vercel Auth), and deploy `dev` as a **Preview** deployment.
4. Capture the actual `https://*.vercel.app` Preview URL and run Stage H live QA (`smoke-test.mjs`, browser refresh/routing/responsive/console/CSP checks, Lighthouse Mobile & Desktop).
5. Update `LIVE_STAGING_QA_REPORT.md`, `STAGING_PERFORMANCE_AND_SEO_REPORT.md`, and `PHASE_4_FINAL_REPORT.md` with live evidence.
