# Knight Warriors Chess Academy — Deployment Guide (Platform-Agnostic)

**Owner:** Agent 06 (Deployment Architect)  
*(Do NOT deploy until the owner confirms the hosting provider, final domain, content replacements, and legal review.)*

## 1. Prerequisites

- Node.js `>=20.9.0` (recommended: Node `22` or `24` LTS)
- Clean checkout on target release branch/commit
- Confirmed hosting platform (see `DEPLOYMENT_OPTIONS.md`)
- Confirmed environment variables configured **at build time** (see `ENVIRONMENT_CONFIGURATION.md`)

## 2. Staging / Preview Deployment Steps

1. Set **build-time** environment variables on the staging/preview target:
   - `NEXT_PUBLIC_SITE_URL=https://<your-staging-preview-url>`
   - `ALLOW_INDEXING=false`
2. Run build & checks:
   ```bash
   npm ci
   npm run typecheck
   npm run lint
   npm run build
   ```
   *(If upgrading Next.js majors, delete `.next/` before running `npm run build`.)*
3. Start the server (or let the managed platform run its Next.js adapter):
   ```bash
   npm run start
   ```
4. Verify staging indexing protection & smoke checks:
   ```bash
   node scripts/smoke-test.mjs --base=https://<your-staging-preview-url> --expect-indexing=false
   ```
5. Manually check DevTools console for zero errors and zero unexpected `Content-Security-Policy-Report-Only` violations across `/`, `/about`, `/gallery` (lightbox), `/contact`, and `/does-not-exist`.
6. Protect staging with platform password/access control if supported.

## 3. Public Production Deployment Steps (Blocked Until Owner Sign-Off)

1. Confirm ALL blockers in `CONTENT_REPLACEMENT_CHECKLIST.md` and `ASSET_REPLACEMENT_CHECKLIST.md` are resolved (real photos, OG banner, legal `/privacy`, confirmed schedules/programmes/events/branches).
2. Confirm domain ownership, DNS records, and valid HTTPS certificate with permanent HTTP → HTTPS redirect.
3. Set **build-time** environment variables on production:
   - `NEXT_PUBLIC_SITE_URL=https://<confirmed-owned-domain>`
   - `ALLOW_INDEXING=true`
4. Ensure raw source assets remain only in `assets-src/` (never in `public/`).
5. Run clean `npm ci && npm run typecheck && npm run lint && npm audit --omit=dev --audit-level=high && npm run build`.
6. Deploy atomically to the chosen host.
7. Run production smoke test:
   ```bash
   node scripts/smoke-test.mjs --base=https://<confirmed-owned-domain> --expect-indexing=true
   ```
8. Verify HTTP headers: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy-Report-Only` (or enforced CSP after Stage 1), `X-Powered-By` absent, and `/images/*` `Cache-Control`.
9. Apply staged HSTS rollouts at the TLS/CDN edge per `SECURITY_HEADERS.md`.
10. Capture baseline Lighthouse Mobile & Desktop reports and register monitoring/uptime checks.
11. If using a CDN/reverse proxy caching HTML/RSC, ensure the `rsc` request header and `_rsc` query string are preserved in cache keys.

## 4. Rebuilding Assets (When Replacing Photos)

1. Place high-res source `.jpg`/`.png` originals inside `assets-src/placeholders/`.
2. Run `npm run optimize:images` (requires `sharp@0.35.6` and `tsx@4.23.18`).
3. Update `app/content.ts` metadata (`width`, `height`, `alt`, `isPlaceholder: false`).
4. Re-run `npm run typecheck && npm run lint && npm run build`.
