# Vercel Configuration Audit (Agent 2)

**Date:** 31 December 2026  
**Framework:** Next.js `^16.5.3` (App Router, Turbopack) · React `^19.3.1` · Node `>=20.9.0`  
**`vercel.json` Decision:** **NOT REQUIRED — Next.js App Router handles application routing and `next.config.mjs` headers natively.**

## 1. Recommended Vercel Project Settings

| Setting | Value | Rationale |
|---|---|---|
| **Framework Preset** | **Next.js** | Official verified Next.js adapter; zero custom adapter needed |
| **Root Directory** | `.` *(repository root)* | `package.json`, `next.config.mjs`, `tsconfig.json`, and `app/` live at repo root |
| **Install Command** | `npm ci` *(explicit override recommended)* | Guarantees strict `package-lock.json` reproducibility matching `.github/workflows/ci.yml` |
| **Build Command** | `npm run build` *(default: `next build`)* | Do **not** run `optimize:images` during deploy; optimized WebPs are already committed in `public/images/` |
| **Output Directory** | **Framework default (`.next`)** | Do **not** override to `out` or `dist`; app is **not** `output: 'export'` |
| **Node.js Version** | **`24.x`** | Matches `engines.node: ">=20.9.0"` and CI `node-version: "24"` (Vercel supports 24.x) |
| **Production Branch** | **`main`** *(confirm with owner)* | Currently `3f80801`; **do NOT deploy to Production in Phase 4** |
| **Preview Branches** | **`dev` + PR branches** | `dev` holds all Phase 1–3 code (`ff5a035`) |

## 2. Config Compatibility Check

- **`next.config.mjs`:** Valid for Vercel (`images: { unoptimized: true }`, `poweredByHeader: false`, `async headers()` translated directly to Vercel Edge headers).
- **`.gitignore`:** Already ignores `.vercel/`, `.env`, `.env.*` (allowing `!.env.example`), `.next/`, `out/`, `build/`, `node_modules/`.
- **No conflicting configs:** No `vercel.json`, `netlify.toml`, `Dockerfile`, `output: 'export'`, or `output: 'standalone'` exist.
- **Static prerender count (verified):** **`46/46`** prerendered routes (`39` content routes under `/[[...slug]]`, `5` metadata/icon/manifest routes, plus internal `/_not-found` and `/_global-error`). *(Note: an older QA doc mentioned `47/47` from Next.js `14.2.15`; actual Next.js `16.5.3` count is `46/46`.)*
- **Plan note:** Confirm Vercel Hobby (non-commercial) vs Pro terms for an academy before public launch.
