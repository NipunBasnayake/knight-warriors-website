# Knight Warriors Chess Academy — Security Headers & CSP Specification

**Owner:** Agent 05 (Security Engineer)

## 1. Headers Configured in `next.config.mjs`

| Header | Route Scope | Value | Purpose |
|---|---|---|---|
| `X-Powered-By` | All | *(Suppressed via `poweredByHeader: false`)* | Reduces stack fingerprinting |
| `X-Frame-Options` | `/(.*)` | `DENY` | Clickjacking protection (also protects while CSP is Report-Only) |
| `X-Content-Type-Options` | `/(.*)` | `nosniff` | Prevents MIME sniffing |
| `Referrer-Policy` | `/(.*)` | `strict-origin-when-cross-origin` | Limits referrer sent to external sites (`wa.me`) to origin only |
| `Permissions-Policy` | `/(.*)` | `camera=(), microphone=(), geolocation=()` | Disables unused browser APIs |
| `Content-Security-Policy-Report-Only` | `/(.*)` | See §2 | Safe CSP validation prior to enforcement |
| `Cache-Control` | `/images/:path*` | `public, max-age=86400, stale-while-revalidate=604800` | Safe non-immutable caching for unhashed image filenames |

## 2. Static/SSG-Compatible Content Security Policy

Designed strictly from the application's actual resource inventory (`next/font/google` self-hosted fonts, 100% local images/SVGs, zero external hotlinks, zero third-party JS/analytics, Next.js 16.5.3 SSG inline bootstrap/RSC scripts, 13 React `style={{...}}` attributes, JSON-LD `type="application/ld+json"` non-executable data block):

```http
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; frame-src 'none'
```

- **Why `'unsafe-inline'` without nonces?** Per Next.js 16.5.3 docs (`content-security-policy.md`), nonces require dynamic per-request rendering (`proxy.ts` + `connection()`), which disables SSG & edge caching. For a read-only Phase 1 static site with zero user input, keeping SSG + `'unsafe-inline'` (with **no `'unsafe-eval'`**) is the recommended trade-off.
- **Note on `upgrade-insecure-requests`:** Append `; upgrade-insecure-requests` **only** once the production HTTPS domain is live (omitted during local `http://localhost` testing).
- **Important Report-Only caveat:** Browsers ignore `frame-ancestors` in `Content-Security-Policy-Report-Only`. Keep `X-Frame-Options: DENY` active permanently.
- **Promotion path:** After verifying zero unexpected CSP reports in staging/initial launch, rename header from `Content-Security-Policy-Report-Only` to `Content-Security-Policy` (or apply at CDN/proxy edge without duplicating conflicting headers).

## 3. Staged HSTS Rollout (HTTPS Proxy / CDN Only)

Do **not** configure HSTS unconditionally in `next.config.mjs` or enable `preload` against an unverified domain. Apply at the TLS terminator / CDN *after* confirming valid HTTPS + HTTP→HTTPS redirects:

1. **Pre-launch / staging:** Omit `Strict-Transport-Security`.
2. **Stage 1 (Day 1):** `Strict-Transport-Security: max-age=300`
3. **Stage 2 (Weeks 1–2):** `Strict-Transport-Security: max-age=86400`
4. **Stage 3 (Month 1):** `Strict-Transport-Security: max-age=2592000`
5. **Stage 4 (Steady state):** `Strict-Transport-Security: max-age=31536000` *(add `includeSubDomains` only if every subdomain uses HTTPS; avoid `preload` unless explicitly approved as a long-term commitment).*
