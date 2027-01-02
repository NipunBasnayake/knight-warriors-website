# i18n Architecture — Knight Warriors Chess Academy

**Date:** 01 January 2027  
**Library:** `next-intl@4.17.5` · Next.js `16.5.3` (App Router, Turbopack, SSG) · React `19.3.1`

## 1. Routing Strategy

- **Default Locale:** `en` (`en-LK`, **unprefixed** — preserves all 39 existing English URLs unchanged)
- **Additional Locale:** `si` (`si-LK`, **prefixed `/si`**)
- **`localePrefix: 'as-needed'`** — `/about` serves English; `/si/about` serves Sinhala.
- **`localeDetection: false`** — zero forced browser/IP redirects. Visitors always get the URL they opened and switch languages explicitly.
- **Next.js 16 Proxy (`proxy.ts`):** Uses `createMiddleware(routing)` from `next-intl/middleware` with matcher `'/((?!api|trpc|_next|_vercel|.*\\..*).*)'` so `/images/*`, `/_next/*`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/icon.png`, and `/apple-icon.png` bypass locale rewriting completely.

## 2. Directory Layout

```text
proxy.ts                          # Next.js 16 request proxy (next-intl)
messages/
  en.json                         # Complete English dictionary (UI + structured content)
  si.json                         # Complete natural Sri Lankan Sinhala dictionary
app/
  i18n/
    routing.ts                    # locales, defaultLocale, localePrefix, localeDetection, helpers
    request.ts                    # Server-only getRequestConfig loader
    navigation.ts                 # Locale-aware Link, usePathname, useRouter, redirect
  [locale]/
    layout.tsx                    # <html lang="en-LK|si-LK">, fonts, JSON-LD, MotionProvider
    not-found.tsx                 # Localized branded 404 inside SiteChrome
    [[...slug]]/
      page.tsx                    # Single SSG component tree rendering all 39 × 2 = 78 routes
  components.tsx                  # Server Components (SiteChrome, Footer, StockImage)
  client-components.tsx           # Client Components (Header, LanguageSwitcher, GalleryGrid)
  content.ts                      # Locale-neutral facts, slugs, assets, env config
  motion.tsx / motion-tokens.ts   # Existing Phase 5 Motion system (preserved)
  robots.ts / sitemap.ts / manifest.ts / icon.png / apple-icon.png
```

## 3. Server-Side Translation & Minimal Client JS

- All message resolution runs on the **Server** via `getMessages()` / `getTranslations()` / direct typed message import inside `app/[locale]/[[...slug]]/page.tsx` and `app/components.tsx`.
- **Zero full-dictionary client dumps:** Only the small UI label objects needed by `Header` (`LanguageSwitcher` + nav labels) and `GalleryGrid` (lightbox controls, captions, album link) are passed as props from Server Components to Client Components.
- **Static Generation (SSG):** `app/[locale]/layout.tsx` exports `generateStaticParams()` for `['en', 'si']`, and `app/[locale]/[[...slug]]/page.tsx` exports `dynamicParams = false` + `generateStaticParams()` enumerating all `78` `{ locale, slug }` pairs with `setRequestLocale(locale)`.

## 4. Future CMS Compatibility

Structured collections (`programmes`, `coaches`, `branches`, `events`, `albums`, `schedule`) keep locale-neutral IDs/slugs/images in `app/content.ts`, while locale-specific copy (`title`, `summary`, `format`, `bio`, `note`, `day`, `category`, `alt`, SEO metadata) lives in `messages/{locale}.json` keyed by stable slug — mapping 1:1 to localized CMS documents in a future phase.
