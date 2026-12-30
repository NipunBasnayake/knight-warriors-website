# Knight Warriors Chess Academy — Rollback Plan

**Owner:** Agent 06 (Deployment Architect)

Because Phase 1 is a **100% stateless static SSG website** with **zero database, zero migrations, and zero user uploads**, rollbacks are fast, clean, and carry zero data-loss risk.

## 1. Rollback Triggers

Initiate rollback immediately if post-deploy verification reveals:
- Any valid route returning HTTP `404` or `500`
- Broken images, broken fonts, or blank hydration screen
- Broken navigation, `/gallery` lightbox, or `/contact` `tel:`/`mailto:`/`wa.me` links
- Accidental `ALLOW_INDEXING=true` on staging OR accidental `Disallow: /` on live production
- Security header regression or unexpected CSP enforcement blocking legitimate scripts/styles

## 2. Rollback Procedures by Platform

- **Option A — Vercel / Managed Next.js:** Select the last known-good deployment in the dashboard → click **Promote / Rollback to Production**. Instant (seconds), zero rebuild required.
- **Option B — Docker:** Repoint orchestrator/compose to the previous immutable image tag (`:<previous-git-sha>`) and restart/roll out.
- **Option C — Nginx/Caddy + Standalone Server:** Swap the `/opt/kw/current` symlink back to `/opt/kw/releases/<previous-git-sha>` and reload systemd/PM2.
- **Option D — Container PaaS (Railway/Render/Fly/Coolify):** Use the platform's one-click rollback / redeploy previous commit/release.
- **Git fallback (if rebuilding):** Revert the offending commit on a release branch (never force-push `main` without team sign-off), delete `.next/`, and rebuild with `npm ci && npm run build`.

## 3. Post-Rollback Verification

1. Run `node scripts/smoke-test.mjs --base=https://<target-url> --expect-indexing=<false|true>`.
2. Purge CDN/proxy HTML cache if stale responses appear (especially `robots.txt`, `sitemap.xml`, and homepage HTML).
3. Verify `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `ALLOW_INDEXING` state.
4. Record the incident root cause, rollback timestamp, and remediation ticket before attempting a re-deploy.
