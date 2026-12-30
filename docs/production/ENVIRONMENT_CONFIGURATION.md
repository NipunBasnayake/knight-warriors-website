# Knight Warriors Chess Academy — Environment Configuration

**Owner:** Agent 04 (Environment & Build Engineer)

## 1. Runtime & Build Toolchain

- **Node.js:** `>=20.9.0` (enforced in `package.json` `"engines"`; tested on `v24.14.1`)
- **npm:** `11.19.0`
- **Framework:** Next.js `16.5.3` (Turbopack) · React `19.3.1` · TypeScript `5.7.2`
- **Template file:** `.env.example` (committed); real `.env*` files are excluded by `.gitignore`.

## 2. Environment Variables

Both variables are **read at build time** and baked into static HTML, canonical URLs, Open Graph tags, JSON-LD, `robots.txt`, and `sitemap.xml`. **Changing either variable requires rebuilding (`npm run build`).**

| Variable | Required? | Default / Behaviour When Unset | Staging / Preview | Public Production |
|---|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Required for indexing** | Falls back to unconfirmed placeholder `https://knightwarriors.lk` for local `metadataBase` stability, with `isSiteUrlConfigured = false` (forces indexing OFF) | Set to actual preview origin (e.g. `https://preview.example.com`) | Set to **confirmed, owned HTTPS origin** (no trailing slash) |
| `ALLOW_INDEXING` | Optional (**fail-safe `false`**) | `false` — indexing is disabled unless strictly `"true"` **AND** `NEXT_PUBLIC_SITE_URL` is a valid `https://` origin | `ALLOW_INDEXING=false` | `ALLOW_INDEXING=true` *(ONLY after domain, legal, photo & copy sign-off)* |

## 3. Fail-Safe Validation Logic (`app/content.ts`)

```ts
export const allowIndexing =
  process.env.ALLOW_INDEXING === 'true' && siteConfig.isConfigured && siteConfig.isHttps;
```

- **Malformed URL:** Logs a `[config] Invalid NEXT_PUBLIC_SITE_URL` warning in production builds and forces `allowIndexing = false`.
- **Missing URL or HTTP URL:** Forces `allowIndexing = false` (prevents accidental indexing of `localhost`, preview URLs, or unconfirmed fallback domains).
- **Typo in `ALLOW_INDEXING` (e.g. `yes`, `1`, `TRUE`):** Evaluates to `false` (fail-closed).
- **`robots.txt` (`app/robots.ts`):** When `allowIndexing` is `false`, outputs `Disallow: /` and omits the `Sitemap:` line so an unconfirmed fallback domain is never advertised.

## 4. Domain Status

`knightwarriors.lk` is **NOT assumed to be purchased, verified, or final**. Confirm domain ownership and DNS before setting `NEXT_PUBLIC_SITE_URL` and `ALLOW_INDEXING=true`.

## 5. Reproducible Builds (`npm ci`)

- `package.json` uses caret (`^`) ranges; always install with `npm ci` in CI/CD so `package-lock.json` is enforced strictly.
- Delete `.next/` before rebuilding whenever upgrading Next.js major versions.
- Note: On Windows, `npm ci` requires stopping any running `next dev` / `next start` process holding file locks inside `node_modules/`.
