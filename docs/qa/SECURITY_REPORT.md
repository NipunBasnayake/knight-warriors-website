# Knight Warriors Chess Academy — Security & Production Readiness Report

## 1. Confirmed Clean Areas

- **No XSS / code-injection sinks** in application source (the only `dangerouslySetInnerHTML` is static `JSON.stringify(organizationSchema).replace(/</g, '\\u003c')` for JSON-LD in `app/layout.tsx`, using strictly hardcoded academy constants).
- **No exposed secrets or `.env` files** in repository or Git history.
- **SVGs are benign** (static vector shapes only; zero scripts, handlers, `foreignObject`, or external URLs).
- **`poweredByHeader: false`** configured in `next.config.mjs` (confirmed `x-powered-by` absent in live responses).
- **No backend / auth / payment attack surface** in Phase 1 (public read-only static site).

## 2. Remediations Applied

1. **HTTP Security Headers (`KW-014`):** Added `async headers()` in `next.config.mjs` and verified live on `GET /`:
   - `X-Frame-Options: DENY`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
2. **Centralized Domain Config (`KW-031`):** Replaced 3 hardcoded `'https://knightwarriors.lk'` literals with validated `siteUrl` reading `process.env.NEXT_PUBLIC_SITE_URL`.
3. **Staging Indexing Guard (`KW-015`):** Added `ALLOW_INDEXING=false` opt-out in `app/layout.tsx` & `app/robots.ts`, plus `noindex` on draft-only routes.
4. **`.gitignore` Hardening (`KW-036`):** Added `*.p12`, `*.pfx`, `*.jks`, `*.crt`, `id_rsa*`, `credentials*.json`, `service-account*.json`.
5. **Routing Integrity (`KW-001`, `KW-002`):** Added `export const dynamicParams = false;` and exact segment-length validation, stopping arbitrary cache-poisoning writes on Windows hosts and duplicate 200 responses.

## 3. Dependency Vulnerability Audit (`npm audit --json`)

Baseline `npm audit` exited with code `1` reporting **9 vulnerabilities** (1 critical, 5 high, 3 moderate) — primarily tied to pinned `next@14.2.15`, `sharp@0.33.5`, `eslint-config-next@14.2.15`, and transitive dev dependencies (`postcss`, `glob`, `minimatch`, `tsx`, `esbuild`).

| Package | Severity | Direct? | Fix Path |
|---|---|---|---|
| `next` (`14.2.15`) | Critical | Yes | Upgrade to patched `14.2.x` (`>=14.2.35`) or Next.js 15/16 *(major breaking upgrade deferred from Phase 1 QA)* |
| `sharp` (`0.33.5`) | High | Yes (devDep) | Upgrade to `0.35.x` when convenient (build-time script only) |
| `eslint-config-next` (`14.2.15`) | High | Yes (devDep) | Align with `next` upgrade |
| `postcss` / `glob` / `minimatch` | High/Moderate | Transitive | Resolved with `next` / `eslint-config-next` upgrade |
| `tsx` / `esbuild` | Moderate | Yes (devDep) | `npm update tsx` (non-breaking) |

**Risk Context:** Because Phase 1 serves static prerendered pages with `images: { unoptimized: true }`, no middleware, no API routes, and no auth, immediate runtime exposure is significantly reduced — **however, upgrading `next` MUST be completed before re-enabling Next.js Image Optimization or adding backend/CMS/LMS features.**

## 4. Remaining Production-Readiness Recommendations

1. **HTTPS & CSP / HSTS:** Configure `Strict-Transport-Security` and a tested `Content-Security-Policy` (including `frame-ancestors 'none'`) at your reverse proxy/CDN (Vercel/Cloudflare/Nginx) once HTTPS is active.
2. **SVG Safety:** With `unoptimized: true`, any future untrusted SVG placed in `public/` bypasses Next.js's SVG guard; keep `public/` strictly restricted to audited static assets.
3. **Helper Scripts (`KW-036`):** Add `--proto '=https' --proto-redir '=https' --connect-timeout 10 --max-time 60`, MIME validation, and non-zero exit on failures if `scripts/download-placeholder-images.sh` is reused.
4. **Minor Repo Items:** Add `rel="noopener noreferrer"` to `preview.html:446` (non-public static concept) and add an `engines` field in `package.json`.
