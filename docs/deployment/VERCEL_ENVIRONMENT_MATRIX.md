# Vercel Environment Variable & Secrets Matrix (Agent 3)

**Date:** 31 December 2026  
**Secret Audit Result:** **CLEAN** — zero `.env*` secret files, API keys, tokens, or private keys in working tree or Git history.

## 1. Exhaustive Codebase `process.env.*` Inventory

Only **5** `process.env.*` reads exist across the entire codebase, **all centralized in `app/content.ts`**:
1. `process.env.NEXT_PUBLIC_SITE_URL`
2. `process.env.ALLOW_INDEXING`
3. `process.env.VERCEL_ENV` *(added in Phase 4 local hardening)*
4. `process.env.VERCEL_BRANCH_URL` *(added in Phase 4 local hardening)*
5. `process.env.VERCEL_URL` *(added in Phase 4 local hardening)*
6. `process.env.NODE_ENV` *(warning log guard only)*

No client component (`app/client-components.tsx`) imports `siteUrl` or `allowIndexing`.

## 2. Variable Classification Matrix

| Variable | Required? | Visibility | Phase | Local Dev | Vercel Preview (Staging) | Vercel Production (Pre-Launch → Launch) |
|---|---|---|---|---|---|---|
| `ALLOW_INDEXING` | Optional (fail-safe `false`) | Server/Build-only | **Build-time** | `false` / unset | **`false`** *(also hard-blocked in code when `VERCEL_ENV === 'preview'`)* | `false` pre-launch → `true` *only* after owner sign-off |
| `NEXT_PUBLIC_SITE_URL` | Optional for build; **Required for indexing** | Public (origin only — never a secret) | **Build-time** | Unset or `http://localhost:3000` | Optional (auto-falls back to `https://${VERCEL_BRANCH_URL \|\| VERCEL_URL}` on Vercel Preview!) or fixed staging alias | **Required before indexing:** confirmed, owned `https://` origin (no trailing slash) |
| `VERCEL_ENV` | Platform-managed | System | Build-time | Unset | `preview` (auto) | `production` (auto) |
| `VERCEL_BRANCH_URL` | Platform-managed | System (host only) | Build-time | Unset | `<project>-git-<branch>-<scope>.vercel.app` (auto) | Auto |
| `VERCEL_URL` | Platform-managed | System (host only) | Build-time | Unset | `<project>-<hash>-<scope>.vercel.app` (auto) | Auto |
| `NODE_ENV` | Platform-managed | System | Build & Runtime | `development` | `production` (during `next build`) | `production` |

## 3. Phase 4 Hardening Verified (`app/content.ts`)

Simulated build with `VERCEL_ENV=preview`, `VERCEL_BRANCH_URL=kw-git-dev.vercel.app`, and **accidental** `ALLOW_INDEXING=true`:
- `robots.txt` → `User-Agent: *` / `Disallow: /` *(no `Sitemap:` line)*
- `<meta name="robots">` → `noindex, nofollow` *(all 39 routes `noindex`)*
- `<link rel="canonical">` → `https://kw-git-dev.vercel.app/about`
- `<meta property="og:url">` → `https://kw-git-dev.vercel.app/about`
- `LEAKS_KW_LK` → **`false`** *(zero leakage of unconfirmed `knightwarriors.lk`!)*
- `scripts/smoke-test.mjs --expect-indexing=false` → **`0` failures**
