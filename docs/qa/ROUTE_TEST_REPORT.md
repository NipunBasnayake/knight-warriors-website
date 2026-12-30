# Knight Warriors Chess Academy — Route Test Report

**Server:** `next start -p 3000` (Production SSG build, `47/47` static pages)  
**Test Script:** Automated HTTP verification across all 39 content routes, 15 invalid/edge routes, 5 meta/icon routes, and 7 referenced image assets.

## 1. Summary

| Category | Count | Passed | Failed |
|---|---:|---:|---:|
| Valid Content Routes | 39 | 39 | 0 |
| Meta / Icon / Manifest Routes | 5 | 5 | 0 |
| Referenced Image Assets | 7 | 7 | 0 |
| Duplicate `<title>` Groups | 0 | Pass | 0 |
| Orphaned Routes (zero inbound links) | 0 | Pass | 0 |
| Invalid / Extra-Segment Routes | 13 | 13 (HTTP `404` branded) | 0 |
| Case-Variant Routes (`/ABOUT`, `/About`) | 2 | Note below* | 0 poisoning |

*\*On Windows NTFS local `next start`, first request to uppercase `/ABOUT` or `/About` may trigger Next.js's case-insensitive file lookup (`STALE`) before returning `404` on subsequent hits; however, with `export const dynamicParams = false;` added, **`/about`, `/programmes`, `/contact`, and `/branches` remain healthy HTTP `200` pages with their real `<h1>` content and zero cache poisoning.** On case-sensitive Linux/Vercel/Cloudflare production hosts, uppercase paths return a clean `404` immediately.*

## 2. Valid Routes Verified (All HTTP `200`)

Every route below verified: HTTP `200`, unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:url`, `application/ld+json`, exactly `1` `<h1>` inside `<main>`, and correct `robots` directive (`noindex` strictly on draft-only routes).

- `/` — Home
- `/about` — About the academy
- `/programmes` — Chess programmes
  - `/programmes/beginner-chess-programme`
  - `/programmes/intermediate-chess-programme`
  - `/programmes/advanced-chess-programme`
  - `/programmes/individual-coaching`
  - `/programmes/online-chess-coaching`
  - `/programmes/tournament-practice-preparation`
- `/coaches` — Coaching team
  - `/coaches/hasantha-abeywardhana` *(title fixed: was doubled generic)*
  - `/coaches/nipun-basnayaka` *(title fixed: was doubled generic)*
- `/branches` — Branches and locations
  - `/branches/nattandiya`, `/branches/dankotuwa`, `/branches/kirimatiyana`, `/branches/botalegama`, `/branches/mahawewa`, `/branches/lunuwila`, `/branches/negombo` *(all 7 titles fixed: were doubled generic)*
- `/achievements` — Achievements
  - `/achievements/verified-records` *(`noindex`, linked from `/achievements`)*
- `/events` — Events and tournaments
  - `/events/junior-chess-championship`
  - `/events/chess-training-workshop`
  - `/events/online-practice-arena`
- `/gallery` — Gallery
  - `/gallery/achievements-awards`, `/gallery/events-tournaments`, `/gallery/training-sessions`, `/gallery/coaches-academy-team`, `/gallery/branches-academy-life`, `/gallery/chess-camps-workshops`, `/gallery/online-training`, `/gallery/our-journey-since-2015` *(all 8 linked directly from `/gallery` cards and lightbox)*
- `/news` — Newsroom
  - `/news/academy-note` *(`noindex`, linked from `/news`)*
- `/contact` — Contact the academy
- `/privacy` — Privacy notice

## 3. Meta, Manifest & Icon Routes (All HTTP `200`)

- `/robots.txt` (`text/plain`)
- `/sitemap.xml` (`application/xml`, 37 published URLs)
- `/manifest.webmanifest` (`application/manifest+json`)
- `/icon.png` (`image/png`, 64×64)
- `/apple-icon.png` (`image/png`, 180×180)

## 4. Invalid & Extra-Segment Routes (All HTTP `404` Branded `"That square is empty."`)

- `/does-not-exist` → `404`
- `/programmes/nonexistent` → `404`
- `/programmes/beginner-chess-programme/extra` → `404` *(fixed from `200`)*
- `/coaches/nonexistent` → `404`
- `/coaches/hasantha-abeywardhana/extra` → `404` *(fixed from `200`)*
- `/branches/nonexistent` → `404`
- `/branches/nattandiya/extra` → `404` *(fixed from `200`)*
- `/events/nonexistent` → `404`
- `/events/junior-chess-championship/extra` → `404` *(fixed from `200`)*
- `/gallery/nonexistent` → `404`
- `/gallery/training-sessions/extra` → `404` *(fixed from `200`)*
- `/achievements/nonexistent` → `404`
- `/news/nonexistent` → `404`

## 5. Browser History & Nested Reload Check

- Direct load `/programmes/beginner-chess-programme` → HTTP `200`
- Navigate `/programmes` → `/programmes/beginner-chess-programme` → Reload → Back → Forward → PASS
- `/contact` direct channels verified: `tel:+94776496570`, `tel:+94778806029`, `https://wa.me/94776496570`, `https://wa.me/94778806029`, `mailto:chess.knightwarriors@gmail.com`.
