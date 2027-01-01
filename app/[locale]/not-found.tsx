import Link from 'next/link';
import { useLocale } from 'next-intl';
import { SiteChrome } from '../components';
import { isAppLocale, localizedPath, routing } from '../i18n/routing';
import { getSiteMessages } from '../messages';

export default function LocaleNotFound() {
  const rawLocale = useLocale();
  const locale = isAppLocale(rawLocale) ? rawLocale : routing.defaultLocale;
  const t = getSiteMessages(locale);

  return (
    <SiteChrome locale={locale}>
      <section className="page-hero">
        <div className="kw-container">
          <span className="kw-eyebrow" style={{ color: '#a9d8f4' }}>
            {t.notFound.eyebrow}
          </span>
          <h1>{t.notFound.title}</h1>
          <p>{t.notFound.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="kw-container empty-panel">
          <h2>{t.notFound.heading}</h2>
          <p>{t.notFound.body}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
            <Link className="kw-button kw-button-primary" href={localizedPath(locale, '')}>
              {t.notFound.homeButton} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="kw-button kw-button-blue" href={localizedPath(locale, 'programmes')}>
              {t.notFound.programmesButton}
            </Link>
            <Link className="kw-button kw-button-dark-outline" href={localizedPath(locale, 'contact')}>
              {t.notFound.contactButton}
            </Link>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
