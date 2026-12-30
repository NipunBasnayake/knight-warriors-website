# Knight Warriors Chess Academy — Release Checklist

**Owner:** Agent 08 (Release QA & CI Engineer)

## A. Staging / Private Preview Release Checklist

- [x] Raw `.jpg` originals (`9.51 MB`) and stale `README.md` moved out of `public/`
- [x] `scripts/optimize-images.ts` updated to read `assets-src/placeholders/` and verified with `sharp@0.35.6`
- [x] `.env.example` created documenting `NEXT_PUBLIC_SITE_URL` and `ALLOW_INDEXING`
- [x] Fail-safe `allowIndexing` guard implemented (`ALLOW_INDEXING === 'true'` + valid HTTPS `NEXT_PUBLIC_SITE_URL`)
- [x] `.github/workflows/ci.yml` created (`npm ci`, `npm audit --omit=dev --audit-level=high`, `typecheck`, `lint`, `build`, artifact & `public/` hygiene checks)
- [x] Reusable `scripts/smoke-test.mjs` created and passing
- [x] `npm audit` reports `0` vulnerabilities
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` (`46/46` static pages) pass
- [x] Staging smoke test (`--expect-indexing=false`) passes (`robots.txt` = `Disallow: /`, all 39 routes `noindex`)
- [ ] Hosting platform selected and staging environment provisioned with `ALLOW_INDEXING=false`
- [ ] Password/access protection enabled on staging preview (recommended)
- [ ] Post-deploy smoke test executed against live HTTPS staging URL

## B. Public Production Launch Checklist (All Required Before `ALLOW_INDEXING=true`)

- [ ] Owner confirms official owned domain & DNS configuration
- [ ] `NEXT_PUBLIC_SITE_URL` set to confirmed `https://` origin at build time
- [ ] Valid TLS certificate + permanent HTTP → HTTPS redirect active
- [ ] All `BLOCKER` items in `ASSET_REPLACEMENT_CHECKLIST.md` replaced (incl. `1200×630` branded OG image & 2 SVG fallbacks)
- [ ] All `BLOCKER` items in `CONTENT_REPLACEMENT_CHECKLIST.md` resolved (schedules, programmes, events, internal copy, sample meta descriptions)
- [ ] Legal review completed and approved for `/privacy` (incl. Sri Lanka PDPA considerations)
- [ ] Written parent/guardian consent register in place for all real minor photos/names
- [ ] Coach portraits, bios, and exact credential wording confirmed
- [ ] All 7 branch addresses, districts (confirm Negombo/Gampaha), and map links supplied
- [ ] User decision confirmed on `Sample schedule` amber pill in `app/[[...slug]]/page.tsx`
- [ ] `Content-Security-Policy-Report-Only` verified violation-free on staging and promoted to enforced `Content-Security-Policy`
- [ ] Staged HSTS rollout started at TLS/CDN edge (`max-age=300` first, no `preload`)
- [ ] Lighthouse Mobile & Desktop baseline captured on production HTTPS
- [ ] `ALLOW_INDEXING=true` set only after ALL checks above pass, followed by rebuild & `node scripts/smoke-test.mjs --base=https://<domain> --expect-indexing=true`
- [ ] Uptime monitoring configured + rollback owner assigned
