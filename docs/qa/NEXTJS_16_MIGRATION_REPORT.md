# Knight Warriors Chess Academy — Next.js 16 Dependency Security Migration Report

**Date:** 30 December 2026  
**Branch:** `dev` (uncommitted working-tree migration; no commits, pushes, or deployments performed)  
**Environment:** Node `v24.14.1` · npm `11.19.0` (satisfies `engines.node >= 20.9.0`)

---

## 1. Before / After Dependency Versions

| Package | Section | Before | After (Installed) | Reason |
|---|---|---:|---:|---|
| `next` | `dependencies` | `14.2.15` | `16.5.3` (`^16.5.3`) | Resolves critical/high advisories (incl. Image Optimization & PostCSS transitive CVEs) |
| `react` | `dependencies` | `18.3.1` | `19.3.1` (`^19.3.1`) | Supported React 19 release aligned with Next.js 16 |
| `react-dom` | `dependencies` | `18.3.1` | `19.3.1` (`^19.3.1`) | Matches `react@19.3.1` |
| `@types/react` | `devDependencies` | `18.3.12` | `19.3.4` (`^19.3.4`) | Aligned React 19 TypeScript definitions |
| `@types/react-dom` | `devDependencies` | `18.3.1` | `19.3.0` (`^19.3.0`) | Aligned React DOM 19 TypeScript definitions |
| `eslint` | `devDependencies` | `8.57.1` | `9.39.5` (`^9.39.5`) | Required `>=9.0.0` by `eslint-config-next@16.5.3`; capped at ESLint 9 due to plugin peers* |
| `eslint-config-next` | `devDependencies` | `14.2.15` | `16.5.3` (`^16.5.3`) | Matches `next@16.5.3`; resolves `glob`/`minimatch` advisories |
| `sharp` | `devDependencies` | `0.33.5` | `0.35.6` (`^0.35.6`) | Resolves `libvips`/`libheif`/`librsvg` high advisories |
| `tsx` | `devDependencies` | `4.19.2` | `4.23.18` (`^4.23.18`) | Resolves `esbuild` moderate advisory (`<=0.24.2` → `0.28.2`) |
| `@types/node` | `devDependencies` | `22.10.2` | `22.10.2` | Unchanged (compatible) |
| `typescript` | `devDependencies` | `5.7.2` | `5.7.2` | Unchanged (satisfies `eslint-config-next` peer `>=4.8.4 <6.1.0`) |

*\*Why ESLint 9.39.5 instead of ESLint 10:* Three plugins bundled by `eslint-config-next@16.5.3` still cap their ESLint peer range at `^9`: `eslint-plugin-react@7.37.5` (`^9.7`), `eslint-plugin-jsx-a11y@6.10.2` (`^9`), and `eslint-plugin-import@2.32.0` (`^9`).

**Peer Dependency Tree Check (`npm ls --all`):** Zero invalid, missing, extraneous, or `ERESOLVE` peer mismatches.

**Note on Version Ranges:** `npm install` converted previously exact-pinned dependencies (`next`, `react`, `react-dom`, `@types/react*`, `eslint`, `eslint-config-next`, `sharp`, `tsx`) to caret (`^`) ranges. Use `npm ci` against `package-lock.json` for reproducible installs.

---

## 2. Breaking Changes Addressed

1. **Async Request APIs (`app/[[...slug]]/page.tsx`):**
   - Changed `type Props = { params: { slug?: string[] } }` → `type Props = { params: Promise<{ slug?: string[] }> }`.
   - Updated `generateMetadata` to `const { slug } = await params;`.
   - Converted `export default function Page` → `export default async function Page` with `const { slug } = await params;`.
   - *(No `cookies()`, `headers()`, `draftMode()`, `searchParams`, `useParams`, or `useSearchParams` usages existed.)*
2. **Removed `next lint` Command (`package.json`) & Legacy `.eslintrc.json`:**
   - Replaced `"lint": "next lint"` with `"lint": "eslint ."`.
   - Removed `.eslintrc.json` and added native flat config **`eslint.config.mjs`** using `eslint/config`, `eslint-config-next/core-web-vitals`, and `eslint-config-next/typescript`, ignoring `.next/**`, `out/**`, `build/**`, `next-env.d.ts`, and `docs/**`.
3. **Deprecated `next/image` `priority` Prop:**
   - Replaced `priority` with `preload` in `app/components.tsx` (`StockImage`), `app/client-components.tsx` (header logo), and `app/[[...slug]]/page.tsx` (hero primary image).
4. **React 19 TypeScript Compatibility:**
   - Audited all `useRef`, callback refs, `children` props, and event listeners. Already React 19 compatible (`useRef<T>(null)` usages already guarded/optional-chained; callback ref returns `void`; no `forwardRef`, `defaultProps`, `React.FC`, or `JSX.Element`).
5. **Auto-Updated TypeScript Config & Next Types:**
   - Next.js 16 automatically updated `tsconfig.json` (`"jsx": "preserve"` → `"jsx": "react-jsx"`, added `".next/dev/types/**/*.ts"` to `include`) and `next-env.d.ts`.
6. **Added `engines` Constraint (`package.json`):**
   - Added `"engines": { "node": ">=20.9.0" }` matching Next.js 16 and `sharp@0.35.6`.
7. **Build Cache Lesson (Important):**
   - The first `next build` after upgrading reused a stale `.next/` directory from Next.js `14.2.15`, causing `/_not-found`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/icon.png`, and `/apple-icon.png` to return HTTP `500` under `next start`. Deleting `.next/` and running a clean `npm run build` fixed all 46 static routes immediately. **Always delete `.next/` when upgrading Next.js majors.**

---

## 3. Explicit Decision on `images.unoptimized`

**Decision: Keep `images: { unoptimized: true }` in `next.config.mjs` for Phase 1.**

- **Rationale:**
  1. All production photographic assets in `public/images/placeholders/` and `public/images/knight-warriors-logo-sm.webp` are already locally resized and WebP-compressed via `npm run optimize:images` (`sharp@0.35.6`).
  2. Keeping `unoptimized: true` preserves identical static-friendly asset paths and avoids runtime image-processing CPU/memory overhead and server-side image-optimizer exposure.
  3. It keeps deployment flexible across both Node/Vercel hosting (needed for `async headers()`) and static/CDN frontends where `/_next/image` is not configured.
- **When to reconsider:** If the academy selects a hosting runtime that supports `/_next/image` (such as Vercel or a managed Node server) and adds high-volume real photography via a Phase 2 CMS, remove `unoptimized: true` and test responsive AVIF/WebP delivery.

---

## 4. `next.config.mjs` Security Headers Preserved

All security headers and flags remain intact with zero bypasses:
- `poweredByHeader: false` (verified `x-powered-by` absent in HTTP response)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 5. Verification & Test Results

| Check | Result | Details |
|---|---|---|
| `npm run typecheck` | **PASS** | Exit `0`, 0 errors |
| `npm run lint` (`eslint .`) | **PASS** | Exit `0`, 0 errors, 0 warnings (flat config + React Hooks v7 + TypeScript ESLint) |
| `npm run optimize:images` | **PASS** | Exit `0`, `sharp@0.35.6` + `tsx@4.23.18` produced identical optimized WebPs (`82.8 kB`, `89.9 kB`, `78.1 kB`, `176 kB`) |
| Clean `npm run build` (Turbopack) | **PASS** | Exit `0`, compiled in `2.3s`, **`46/46` static pages** (`/_not-found`, 39 `/[[...slug]]` routes, `/apple-icon.png`, `/icon.png`, `/manifest.webmanifest`, `/robots.txt`, `/sitemap.xml`) |
| `npm audit` & `npm audit --omit=dev` | **PASS** | **0 vulnerabilities** (`0` critical, `0` high, `0` moderate, `0` low; down from 9 total) |
| Automated Route/SEO/Header Suite | **PASS** | `TOTAL FAILURES: 0` — 39/39 valid routes (`200`, unique titles, canonical, OG, JSON-LD, 1 `<h1>` inside `<main>`), 0 orphaned routes, 13/13 invalid/extra-segment routes (`404` branded), `/ABOUT` → `404` immediately (even on Windows NTFS!) while `/about` stayed `200`, 5/5 meta/icon routes (`200`), 7/7 assets (`200`), all 4 security headers present |
| Live Browser Regression (`http://localhost:3001`) | **PASS** | Desktop `1440×900`, tablet `1024×768`, mobile `375×812` & `320×700`: `0` console errors, `0` failed requests on valid routes, self-hosted fonts loaded (`200`), navigation/history/reload, `/gallery` lightbox (`ArrowRight` + `Escape` focus return), branded 404s on `/does-not-exist` & `/programmes/beginner-chess-programme/extra`, mobile menu active indicator & Escape restore, `0` horizontal overflow |

---

## 6. Remaining Security Risks & Operational Notes

| Item | Severity | Status / Recommendation |
|---|---|---|
| `npm audit` known vulnerabilities | None | **0 remaining** (prod & dev) |
| `eslint@9.39.5` EOL deprecation notice | Low (maintenance) | Currently required because `eslint-plugin-react`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-import` bundled by `eslint-config-next@16.5.3` cap peer deps at ESLint 9. Upgrade to ESLint 10 once `eslint-config-next` updates those plugins. |
| Lifecycle install script (`esbuild@0.28.2`, dev-only via `tsx`) | Low (supply chain) | Allowlist `esbuild` if running `npm run optimize:images` in strict `--ignore-scripts` environments (`fsevents@2.3.3` is macOS-only optional). |
| Missing `CSP` and `HSTS` headers | Medium (hosting edge) | Configure `Strict-Transport-Security` and a tested `Content-Security-Policy` (accounting for Next.js bootstrap scripts and the static JSON-LD `<script>` in `app/layout.tsx`) at the production HTTPS reverse proxy/CDN. |
| Raw unreferenced JPGs in `public/images/placeholders/` (`9.51 MB`) | Low (asset bloat) | Kept intact per migration rules; move to a non-public source directory (e.g. `assets-src/`) before public launch. |
| Pre-launch content placeholders | Launch gate | Replace stock photos, draft `/privacy`, sample programmes/events, and OG placeholder image before public release; set `ALLOW_INDEXING=false` on preview/staging deployments. |
| Pre-existing port `3000` process | Operational note | Local PID `13364` occupied port `3000` during migration (which also caused harmless `EPERM` cleanup warnings on replaced Windows DLL/node files in `node_modules`). Restarting or stopping that old server process before running `npm run start` on port `3000` is recommended. |

---

## 7. Files Changed

- **Added:** `eslint.config.mjs`, `docs/qa/NEXTJS_16_MIGRATION_REPORT.md`
- **Deleted:** `.eslintrc.json`
- **Modified:** `package.json`, `package-lock.json`, `tsconfig.json`, `next-env.d.ts`, `app/[[...slug]]/page.tsx`, `app/components.tsx`, `app/client-components.tsx`
