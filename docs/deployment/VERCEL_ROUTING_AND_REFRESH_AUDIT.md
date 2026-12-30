# Vercel Routing, Refresh & Error Handling Audit (Agent 4)

**Date:** 31 December 2026

## 1. Explicit `vercel.json` Verdict

> **`vercel.json: NOT REQUIRED — Next.js App Router handles application routing.`**

Do **not** create a `vercel.json` file or any catch-all SPA rewrite to `/` or `/index.html`. Adding a generic fallback rewrite would break real HTTP `404` status codes, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/icon.png`, and `/apple-icon.png`.

## 2. All 9 Stage D Questions — Evidence Summary

1. **Automatic nested route support:** **Yes.** All 39 content routes (depths 0–2) are enumerated by `generateStaticParams()` in `app/[[...slug]]/page.tsx` and prerendered in `.next/prerender-manifest.json`.
2. **Browser refresh on nested routes without custom rewrites:** **Yes.** Each route exists as its own static HTML/RSC payload in `.next/server/app/...` (`rewrites: { beforeFiles: [], afterFiles: [], fallback: [] }`).
3. **Catch-all behavior (`[[...slug]]` + `dynamicParams = false`):** Strictly closed (`fallback: false`). Any path outside `generateStaticParams()` returns `404` immediately.
4. **Real HTTP `404` responses:** **Yes.** Unknown paths, invalid slugs, and extra trailing segments return HTTP `404` with the branded `app/not-found.tsx` UI (`"That square is empty."`) and `<meta name="robots" content="noindex"/>`.
5. **SPA fallback rewrite conflicts:** **None.** Zero rewrites exist in `next.config.mjs`.
6. **Legacy URL redirects:** **None.** No legacy redirects or `basePath` exist.
7. **Vercel-specific headers/settings missing from `next.config.mjs`:** **None required.** All 5 security headers, `poweredByHeader: false`, and `/images/:path*` `Cache-Control` are applied natively by Vercel from `next.config.mjs`.
8. **`trailingSlash` behavior:** Default `false` (`308` permanent redirect stripping trailing slashes on non-root paths). Matches `sitemap.ts` and canonical URLs (`/` for root, no trailing slash on subpaths).
9. **Case sensitivity (Vercel Linux vs Windows NTFS):** Vercel runs Linux (strictly case-sensitive), so `/ABOUT`, `/Gallery`, and wrong-case asset paths return immediate `404` with zero cache-poisoning risk.

## 3. Verified Local Edge-Routing Test Results (`next start -p 3001`)

| Request Path | HTTP Status | Location / Content-Type | Expected Result |
|---|---:|---|---|
| `/gallery/` | `308` | `-> /gallery` | Trailing slash stripped |
| `/about/` | `308` | `-> /about` | Trailing slash stripped |
| `/programmes/beginner-chess-programme/` | `308` | `-> /programmes/beginner-chess-programme` | Trailing slash stripped |
| `/programmes/beginner-chess-programme/extra/` | `308` | `-> /programmes/beginner-chess-programme/extra` (`404`) | Strip then `404` |
| `/gallery?utm_source=test&ref=1` | `200` | `text/html` | Valid; canonical strips query |
| `/coaches/hasantha-abeywardhana?tab=bio` | `200` | `text/html` | Valid |
| `/programmes/beginner%2Dchess%2Dprogramme` | `200` | `text/html` | Decoded slug matches |
| `/programmes/foo%2Fbar` | `404` | `text/html` | Branded `404` |
| `/Gallery` | `404` | `text/html` | Branded `404` |
| `/ABOUT` | `404` | `text/html` | Branded `404` (`/about` stays `200`) |
| `/favicon.ico` | `404` | `text/html` | Absent (browser uses `/icon.png` tag) |
| `/sitemap.xml` | `200` | `application/xml` | Valid XML (37 URLs) |
| `/robots.txt` | `200` | `text/plain` | `Disallow: /` on staging |
| `/images/knight-warriors-logo-sm.webp` | `200` | `image/webp` | Valid + `Cache-Control` |

*(Live Vercel URL tests for every row above remain pending authorized Preview deployment.)*
