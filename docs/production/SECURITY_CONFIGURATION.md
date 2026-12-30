# Knight Warriors Chess Academy — Security Configuration

**Owner:** Agent 05 (Security Engineer)

## 1. Current Security Posture

- **Dependency audit (`npm audit` & `npm audit --omit=dev`):** **0 vulnerabilities** (`0` critical, `0` high, `0` moderate, `0` low) on Next.js `16.5.3`, React `19.3.1`, Sharp `0.35.6`, ESLint `9.39.5`, `eslint-config-next@16.5.3`, `tsx@4.23.18`.
- **Attack surface:** Read-only static SSG site. Zero backend API routes, zero auth, zero database, zero `<form>`/`<input>` handlers, zero cookies, zero `localStorage`/`sessionStorage`, zero analytics/tracking scripts.
- **Code hygiene:** Zero `eval()`, `new Function`, `innerHTML`, `eslint-disable`, `@ts-ignore`, or `target="_blank"` reverse-tabnabbing issues in `app/`. Single `dangerouslySetInnerHTML` in `app/layout.tsx` serializes strictly static `organizationSchema` JSON-LD with `.replace(/</g, '\\u003c')`.
- **Secret hygiene:** No `.env*` files or secrets exist in repo or Git history. `.gitignore` excludes `.env`, `.env.*` (allowing `!.env.example`), `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.jks`, `*.crt`, `id_rsa*`, `credentials*.json`, `service-account*.json`.
- **External links:** `waLink(index)` in `app/content.ts` now bounds-checks the index (falls back to `academy.whatsapp[0]`, preventing `https://wa.me/undefined`). All `wa.me` links navigate in same tab; `Referrer-Policy: strict-origin-when-cross-origin` prevents path leakage.
- **SVGs:** Both placeholder SVGs contain static geometry only (no `<script>`, event handlers, `foreignObject`, or external URLs). Because `images.unoptimized: true` serves SVGs directly, keep `public/` restricted to audited static assets only.
- **Privacy & minors:** Zero analytics, cookies, or tracking. `/privacy` remains a draft requiring legal/PDPA review prior to launch. Do not add analytics or ad scripts without owner approval and updated privacy notice.
- **Exposed source assets resolved:** 9.51 MB raw `.jpg` originals and stale `README.md` moved out of `public/` into `assets-src/` and `docs/internal/`.

## 2. Pre-Launch Security Gates (Hosting / Edge Required)

1. **HTTPS & TLS:** Confirm valid certificate and permanent HTTP → HTTPS redirect on the verified production domain.
2. **HSTS:** Configure at the TLS/CDN/reverse-proxy layer (see `SECURITY_HEADERS.md` for staged `max-age` rollout — **do not enable preload or HSTS on unverified domains**).
3. **CSP Promotion:** Validate `Content-Security-Policy-Report-Only` on staging across every route, lightbox modal, fonts, and `404` page, then promote to enforced `Content-Security-Policy`.
4. **Build-time env protection:** Ensure `ALLOW_INDEXING=false` on staging/preview and verify `NEXT_PUBLIC_SITE_URL` uses `https://` in production.
5. **Minor operational reminders:**
   - Root-level non-public `preview.html:446` has `target="_blank" rel="noopener"` (missing `noreferrer`; not deployed inside `public/`).
   - `scripts/download-placeholder-images.sh` is an offline helper only (not deployed); harden with `--proto '=https' --proto-redir '=https'`, timeouts, and MIME checks if reused.
   - `eslint@9.39.5` carries an EOL deprecation notice until `eslint-config-next` updates bundled plugin peers for ESLint 10.
   - `esbuild@0.28.2` (dev-only via `tsx`) uses an install script; allowlist if running `npm run optimize:images` with `--ignore-scripts`.
