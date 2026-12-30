# Knight Warriors Chess Academy — Deployment Options Evaluation

**Owner:** Agent 06 (Deployment Architect)  
**Target Stack:** Next.js `16.5.3` (Turbopack) · React `19.3.1` · 46 SSG static pages · `dynamicParams = false` · `async headers()` · `images: { unoptimized: true }` · Zero DB / zero persistent storage / zero auth.

*(Cost tiers are qualitative only — verify current provider pricing and commercial terms before choosing a plan.)*

## 1. Option Matrix

| Criterion | A. Vercel (Managed Next.js) | B. Docker + Node.js | C. Reverse Proxy (Nginx/Caddy) + Standalone | D. Self-Hosted / Container PaaS (Coolify, Railway, Render, Fly.io) |
|---|---|---|---|---|
| **Next.js 16.5.3 Fit** | First-party adapter | Official multi-stage Docker | Official Node server (`server.js` / `next start`) | Official/community Node & Docker templates |
| **Config Change Needed** | **None** | Add `output: 'standalone'` to `next.config.mjs` + `Dockerfile` + `.dockerignore` | Add `output: 'standalone'` + systemd/PM2 + proxy config | None (Nixpacks) or Dockerfile |
| **SSG & `dynamicParams = false`** | Native edge-cached SSG | Identical to `next start` | Identical to `next start` | Identical to `next start` |
| **Security Headers (`async headers()`)** | Enforced at edge | Served by Node + HSTS/CSP at ingress | Served by Node + HSTS/CSP at Nginx/Caddy | Served by Node + HSTS/CSP at platform/proxy |
| **Build-Time Env Vars** | Best (scoped Preview vs Production) | Must pass `ARG`/`ENV` at **build** time | Set in CI/build shell before `npm run build` | Ensure marked **build-time** (not runtime-only) |
| **HTTPS / TLS** | Automatic managed | External LB / ingress / Cloudflare | Automatic (Caddy) or Certbot (Nginx) | Automatic managed |
| **Image Handling** | Works with `unoptimized: true`; easy Phase 2 `/_next/image` | Works with `unoptimized: true` | Works with `unoptimized: true` | Works with `unoptimized: true` |
| **Build Requirements** | `npm ci` + `npm run build` (Node `>=20.9.0`) | Multi-stage image build | CI artifact build recommended | Node `>=20.9.0` buildpack or Docker |
| **Deployment & Rollback** | Atomic immutable deploys; 1-click rollback | Immutable image tags; tag redeploy | Versioned release dir + symlink swap | Git-push deploys; UI rollback |
| **Persistent Storage** | None needed | None needed | None needed | None needed |
| **Logging & Monitoring** | Built-in logs; optional analytics/uptime | `stdout`/`stderr` + container `HEALTHCHECK` | Proxy + systemd/PM2 logs + OS monitoring | Built-in stream logs & health checks |
| **Ops Complexity** | **Lowest** | Medium–High | Highest | Low–Medium |
| **Relative Cost Tier** | Low (verify Hobby commercial terms vs Pro) | Low–Moderate (plus ops time) | Lowest raw VPS (plus ops time) | Low |

## 2. Explicit Decision on `images: { unoptimized: true }`

**Keep `images: { unoptimized: true }` for Phase 1.**
- **Benefits:** All raster assets are pre-optimized locally via `sharp@0.35.6` (`431.8 KB` total active payload); zero runtime optimizer CPU/memory or attack surface; 100% portable across Options A–D.
- **Honest trade-off:** No automatic responsive `srcset` resizing (mobile still downloads `78–176 KB` WebPs) and no AVIF negotiation. Re-evaluate removing `unoptimized: true` in Phase 2 when real high-res academy photos / CMS uploads are added on a runtime supporting `/_next/image`.

## 3. Recommendation

- **Primary Recommendation:** **Option A (Vercel / managed Next.js hosting)** — lowest operational burden, scoped Preview (`ALLOW_INDEXING=false`) vs Production env vars, automatic TLS, and instant rollbacks. *(Verify commercial/non-profit plan terms before launch.)*
- **Strong Alternative / Self-Hosted:** **Option D (Railway / Render / Fly.io / Coolify)** if avoiding vendor lock-in or running on an academy-owned VPS.
- **Avoid Adding Premature Config:** Per Phase 3 rules, no provider-specific config (`vercel.json`, `Dockerfile`, `nginx.conf`) has been committed until the owner confirms the hosting platform.
