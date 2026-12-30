# Staging Security & Privacy Audit (Agent 5)

**Date:** 31 December 2026

## 1. Security Headers Verified Locally (Inherited on Vercel via `next.config.mjs`)

| Header | Configured Value | Status |
|---|---|---|
| `X-Frame-Options` | `DENY` | Active (essential while CSP is Report-Only) |
| `X-Content-Type-Options` | `nosniff` | Active |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Active (prevents path leakage to `wa.me`) |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Active |
| `Content-Security-Policy-Report-Only` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; frame-src 'none'` | Active — Report-Only (0 violations observed locally) |
| `Cache-Control` (`/images/:path*`) | `public, max-age=86400, stale-while-revalidate=604800` | Active (safe non-immutable caching) |
| `X-Powered-By` | *(Suppressed)* | `poweredByHeader: false` |

## 2. Vercel Preview Defense-in-Depth

1. **Application Indexing Lock:** `allowIndexing` is forced `false` whenever `VERCEL_ENV === 'preview'` OR `ALLOW_INDEXING !== 'true'` OR `NEXT_PUBLIC_SITE_URL` is not an explicit HTTPS origin.
2. **Vercel Automatic `X-Robots-Tag: noindex`:** Vercel attaches `X-Robots-Tag: noindex` on `*.vercel.app` Preview deployments automatically (verify live via `curl -sI` post-deploy!).
3. **Draft-Only Routes Note:** `/achievements/verified-records` and `/news/academy-note` emit `noindex, follow` (slightly different from `noindex, nofollow` on other staging pages — still `noindex`, safe).
4. **Deployment Protection Recommendation:** Enable **Vercel Authentication (Standard Protection)** on Preview deployments so draft copy/privacy notice and placeholder stock images are not publicly browsable. *(Note: when running automated `scripts/smoke-test.mjs` against a protected Preview URL, use Vercel's temporary `x-vercel-protection-bypass` header or a short authorized test window — never commit bypass secrets.)*
5. **Vercel Toolbar CSP Note:** If Vercel Toolbar / Live Feedback is enabled on Preview, injected `vercel.live` scripts will produce *expected* Report-Only console entries when signed into Vercel. Verify clean app CSP in an unauthenticated/incognito check.
6. **HSTS:** Do **not** add `Strict-Transport-Security` to `next.config.mjs`. Vercel automatically manages HSTS on `*.vercel.app` domains; custom production domain HSTS follows the staged rollout in `docs/production/SECURITY_HEADERS.md`.

## 3. Secrets & Privacy Check

- `npm audit --omit=dev --audit-level=high`: **0 vulnerabilities**.
- Zero secrets in tracked files or Git history; `.gitignore` covers `.env*`, `.vercel/`, private keys, and credentials JSON files.
- Zero cookies, analytics, trackers, forms, or API routes.
