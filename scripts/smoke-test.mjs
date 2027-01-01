/**
 * Reusable bilingual production smoke test for Knight Warriors Chess Academy (en-LK + si-LK).
 * Usage:
 *   node scripts/smoke-test.mjs [--base=http://127.0.0.1:3000] [--expect-indexing=false|true]
 */

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, '').split('=');
    return [k, v ?? 'true'];
  })
);

const BASE = (args.base ?? 'http://127.0.0.1:3000').replace(/\/$/, '');
const expectIndexing = args['expect-indexing'] === 'true';

const baseRoutes = [
  '/',
  '/about',
  '/programmes',
  '/programmes/beginner-chess-programme',
  '/programmes/intermediate-chess-programme',
  '/programmes/advanced-chess-programme',
  '/programmes/individual-coaching',
  '/programmes/online-chess-coaching',
  '/programmes/tournament-practice-preparation',
  '/coaches',
  '/coaches/hasantha-abeywardhana',
  '/coaches/nipun-basnayaka',
  '/branches',
  '/branches/nattandiya',
  '/branches/dankotuwa',
  '/branches/kirimatiyana',
  '/branches/botalegama',
  '/branches/mahawewa',
  '/branches/lunuwila',
  '/branches/negombo',
  '/achievements',
  '/achievements/verified-records',
  '/events',
  '/events/junior-chess-championship',
  '/events/chess-training-workshop',
  '/events/online-practice-arena',
  '/gallery',
  '/gallery/achievements-awards',
  '/gallery/events-tournaments',
  '/gallery/training-sessions',
  '/gallery/coaches-academy-team',
  '/gallery/branches-academy-life',
  '/gallery/chess-camps-workshops',
  '/gallery/online-training',
  '/gallery/our-journey-since-2015',
  '/news',
  '/news/academy-note',
  '/contact',
  '/privacy',
];

const validRoutes = [
  ...baseRoutes.map((route) => ({ route, locale: 'en', base: route })),
  ...baseRoutes.map((route) => ({ route: route === '/' ? '/si' : `/si${route}`, locale: 'si', base: route })),
];

const invalidRoutes = [
  '/does-not-exist',
  '/si/does-not-exist',
  '/programmes/nonexistent',
  '/si/programmes/nonexistent',
  '/programmes/beginner-chess-programme/extra',
  '/si/programmes/beginner-chess-programme/extra',
  '/coaches/nonexistent',
  '/coaches/hasantha-abeywardhana/extra',
  '/branches/nonexistent',
  '/branches/nattandiya/extra',
  '/events/nonexistent',
  '/events/junior-chess-championship/extra',
  '/gallery/nonexistent',
  '/gallery/training-sessions/extra',
  '/achievements/nonexistent',
  '/news/nonexistent',
  '/ABOUT',
];

const draftOnlyBase = new Set(['/achievements/verified-records', '/news/academy-note']);

function decodeBasic(s) {
  return s
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&#x27;', "'")
    .replaceAll('&quot;', '"');
}

const failures = [];
const titleMap = new Map();
const inboundLinks = new Set();
const imgSrcs = new Set();

for (const entry of validRoutes) {
  // Explicitly pass Accept-Language: si to confirm proxy does NOT force redirect English URLs
  const res = await fetch(BASE + entry.route, {
    redirect: 'manual',
    headers: entry.locale === 'en' ? { 'Accept-Language': 'si-LK,si;q=0.9' } : undefined,
  });
  const html = await res.text();
  const expectedLang = entry.locale === 'en' ? 'en-LK' : 'si-LK';
  const expectedOgLocale = entry.locale === 'en' ? 'en_LK' : 'si_LK';

  const htmlLangMatch = html.match(/<html[^>]*lang="([^"]+)"/i);
  const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/is);
  const descMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i);
  const ogTitleMatch = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/i);
  const ogLocaleMatch = html.match(/<meta[^>]*property="og:locale"[^>]*content="([^"]*)"/i);
  const hasHreflangEn = /rel="alternate"[^>]*hrefLang="en-LK"/i.test(html);
  const hasHreflangSi = /rel="alternate"[^>]*hrefLang="si-LK"/i.test(html);
  const hasHreflangDef = /rel="alternate"[^>]*hrefLang="x-default"/i.test(html);
  const hasJsonLd = /application\/ld\+json/i.test(html);
  const hasNoindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html);
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  const h1InMain = mainMatch ? /<h1[\s>]/i.test(mainMatch[0]) : false;

  const title = titleMatch ? decodeBasic(titleMatch[1]) : 'MISSING';
  if (!titleMap.has(title)) titleMap.set(title, []);
  titleMap.get(title).push(entry.route);

  for (const m of html.matchAll(/href="(\/[^"#?]*)"/gi)) {
    if (!m[1].startsWith('/_next/')) inboundLinks.add(m[1]);
  }
  for (const m of html.matchAll(/src="(\/[^"]*)"/gi)) {
    if (!m[1].startsWith('/_next/')) imgSrcs.add(m[1]);
  }

  const routeIssues = [];
  if (res.status !== 200) routeIssues.push(`STATUS=${res.status}`);
  if (htmlLangMatch?.[1] !== expectedLang) routeIssues.push(`LANG=${htmlLangMatch?.[1]}!=${expectedLang}`);
  if (ogLocaleMatch?.[1] !== expectedOgLocale) routeIssues.push(`OG_LOCALE=${ogLocaleMatch?.[1]}!=${expectedOgLocale}`);
  if (!descMatch) routeIssues.push('NO_DESC');
  if (!canonicalMatch) routeIssues.push('NO_CANONICAL');
  if (canonicalMatch) {
    try {
      const canonicalPathname = new URL(canonicalMatch[1]).pathname;
      if (canonicalPathname !== entry.route) {
        routeIssues.push(`CANONICAL_MISMATCH=${canonicalMatch[1]}`);
      }
    } catch {
      routeIssues.push(`INVALID_CANONICAL=${canonicalMatch[1]}`);
    }
  }
  if (!hasHreflangEn || !hasHreflangSi || !hasHreflangDef) routeIssues.push('MISSING_HREFLANG');
  if (!ogTitleMatch) routeIssues.push('NO_OG_TITLE');
  if (!hasJsonLd) routeIssues.push('NO_JSONLD');
  if (h1Count !== 1) routeIssues.push(`H1=${h1Count}`);
  if (!h1InMain) routeIssues.push('H1_OUTSIDE_MAIN');

  const shouldNoindex = !expectIndexing || draftOnlyBase.has(entry.base);
  if (shouldNoindex && !hasNoindex) routeIssues.push('MISSING_NOINDEX');
  if (!shouldNoindex && hasNoindex) routeIssues.push('UNEXPECTED_NOINDEX');

  // Verify Sinhala routes actually contain Sinhala Unicode characters
  if (entry.locale === 'si' && !/[\u0D80-\u0DFF]/.test(mainMatch?.[0] ?? '')) {
    routeIssues.push('MISSING_SINHALA_COPY');
  }

  if (routeIssues.length > 0) failures.push(`ROUTE ${entry.route}: ${routeIssues.join(', ')}`);
}

// Duplicate titles check
for (const [title, routes] of titleMap.entries()) {
  if (routes.length > 1) failures.push(`DUP_TITLE "${title}": ${routes.join(', ')}`);
}

// Orphaned routes check
for (const entry of validRoutes) {
  if (entry.route !== '/' && !inboundLinks.has(entry.route)) {
    failures.push(`ORPHAN_ROUTE ${entry.route}`);
  }
}

// Invalid / extra-segment / uppercase routes
for (const route of invalidRoutes) {
  const res = await fetch(BASE + route);
  const body = await res.text();
  if (res.status !== 404) failures.push(`EXPECTED_404 ${route}: got ${res.status}`);
  if (!body.includes('That square is empty.') && !body.includes('එම කොටුව හිස්ය.')) {
    failures.push(`UNBRANDED_404 ${route}`);
  }
}

// Confirm /about and /si/about stayed healthy after /ABOUT
const aboutCheck = await fetch(BASE + '/about');
const siAboutCheck = await fetch(BASE + '/si/about');
if (aboutCheck.status !== 200 || siAboutCheck.status !== 200) {
  failures.push(`ABOUT_INTEGRITY_FAIL: en=${aboutCheck.status} si=${siAboutCheck.status}`);
}

// Security headers check
const homeRes = await fetch(BASE + '/');
const requiredHeaders = [
  ['x-frame-options', 'DENY'],
  ['x-content-type-options', 'nosniff'],
  ['referrer-policy', 'strict-origin-when-cross-origin'],
  ['permissions-policy', 'camera=(), microphone=(), geolocation=()'],
];
for (const [name, expected] of requiredHeaders) {
  const actual = homeRes.headers.get(name);
  if (actual !== expected) failures.push(`HEADER ${name}: expected "${expected}", got "${actual}"`);
}
if (homeRes.headers.get('x-powered-by')) {
  failures.push(`HEADER x-powered-by exposed: ${homeRes.headers.get('x-powered-by')}`);
}
const cspHeader = homeRes.headers.get('content-security-policy-report-only') ?? homeRes.headers.get('content-security-policy');
console.log(`CSP Header: ${cspHeader ? 'PRESENT' : 'ABSENT'}`);

// Robots & Sitemap & Icons
const robotsRes = await fetch(BASE + '/robots.txt');
const robotsBody = await robotsRes.text();
if (robotsRes.status !== 200) failures.push(`ROBOTS_STATUS=${robotsRes.status}`);
if (expectIndexing && !/Allow:\s*\//i.test(robotsBody)) {
  failures.push(`ROBOTS_EXPECTED_ALLOW: got ${robotsBody.trim()}`);
}
if (!expectIndexing && !/Disallow:\s*\//i.test(robotsBody)) {
  failures.push(`ROBOTS_EXPECTED_DISALLOW: got ${robotsBody.trim()}`);
}

const sitemapRes = await fetch(BASE + '/sitemap.xml');
const sitemapBody = await sitemapRes.text();
const sitemapLocs = [...sitemapBody.matchAll(/<loc>(.*?)<\/loc>/g)].length;
const hreflangCount = [...sitemapBody.matchAll(/xhtml:link/g)].length;
console.log(`Sitemap URLs: ${sitemapLocs} | hreflang entries: ${hreflangCount}`);
if (sitemapRes.status !== 200 || sitemapLocs !== 74) {
  failures.push(`SITEMAP_CHECK: status=${sitemapRes.status} locs=${sitemapLocs} (expected 74)`);
}

for (const metaPath of ['/manifest.webmanifest', '/icon.png', '/apple-icon.png']) {
  const res = await fetch(BASE + metaPath);
  if (res.status !== 200) failures.push(`META ${metaPath}: status=${res.status}`);
}

// Assets check
for (const src of imgSrcs) {
  const res = await fetch(BASE + src, { method: 'HEAD' });
  if (res.status !== 200) failures.push(`ASSET ${src}: status=${res.status}`);
}

// Ensure raw JPGs and stale README are NOT publicly served
for (const blocked of ['/images/placeholders/stock-classroom-learning.jpg', '/images/placeholders/README.md']) {
  const res = await fetch(BASE + blocked, { method: 'HEAD' });
  if (res.status === 200) failures.push(`EXPOSED_SOURCE_ASSET ${blocked}: status=200`);
}

console.log(`Smoke Test Base: ${BASE} | expectIndexing=${expectIndexing}`);
console.log(`Valid bilingual routes checked: ${validRoutes.length}`);
console.log(`Invalid routes checked: ${invalidRoutes.length}`);
console.log(`Referenced assets checked: ${imgSrcs.size}`);
console.log(`Failures: ${failures.length}`);
if (failures.length > 0) {
  for (const f of failures) console.error('FAIL:', f);
  process.exitCode = 1;
} else {
  console.log('ALL BILINGUAL SMOKE CHECKS PASSED.');
}
