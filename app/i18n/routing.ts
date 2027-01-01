import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'si'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // Never force browser-language or IP redirects; visitors switch languages explicitly.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];

export const htmlLangMap: Record<AppLocale, string> = {
  en: 'en-LK',
  si: 'si-LK',
};

export const ogLocaleMap: Record<AppLocale, string> = {
  en: 'en_LK',
  si: 'si_LK',
};

export function isAppLocale(value: string): value is AppLocale {
  return (routing.locales as readonly string[]).includes(value);
}

/**
 * Build a locale-prefixed URL path (empty string represents homepage).
 * English stays unprefixed ("/", "/about"); Sinhala uses "/si" ("/si", "/si/about").
 */
export function localizedPath(locale: AppLocale, path = ''): string {
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  if (locale === routing.defaultLocale) {
    return clean ? `/${clean}` : '/';
  }
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

export function alternateLanguages(path = '') {
  return {
    'en-LK': localizedPath('en', path),
    'si-LK': localizedPath('si', path),
    'x-default': localizedPath('en', path),
  };
}
