import type { MetadataRoute } from 'next';
import { albums, branches, coaches, programmes, sampleEvents, siteUrl } from './content';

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

  return paths.map((path) => ({
    url: path ? `${siteUrl}/${path}` : `${siteUrl}/`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
