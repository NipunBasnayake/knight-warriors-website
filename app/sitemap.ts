import type { MetadataRoute } from 'next';
import { albums, branches, coaches, programmes, sampleEvents, siteUrl } from './content';
import { alternateLanguages, localizedPath, routing } from './i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    'about',
    'programmes',
    'coaches',
    'branches',
    'achievements',
    'events',
    'gallery',
    'news',
    'contact',
    'privacy',
    ...programmes.map((item) => `programmes/${item.slug}`),
    ...coaches.map((item) => `coaches/${item.slug}`),
    ...branches.map((item) => `branches/${item.slug}`),
    ...sampleEvents.map((item) => `events/${item.slug}`),
    ...albums.map((item) => `gallery/${item.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    const alts = alternateLanguages(path);
    const absoluteAlts = {
      'en-LK': `${siteUrl}${alts['en-LK']}`,
      'si-LK': `${siteUrl}${alts['si-LK']}`,
      'x-default': `${siteUrl}${alts['x-default']}`,
    };

    for (const locale of routing.locales) {
      entries.push({
        url: `${siteUrl}${localizedPath(locale, path)}`,
        changeFrequency: 'monthly',
        priority: path === '' ? 1 : 0.7,
        alternates: { languages: absoluteAlts },
      });
    }
  }

  return entries;
}
