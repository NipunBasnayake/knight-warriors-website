import Image from 'next/image';
import Link from 'next/link';
import type { ImageAsset } from './content';
import { academy, waLink } from './content';
import { localizedPath, type AppLocale } from './i18n/routing';
import { getSiteMessages } from './messages';
import { GalleryGrid, Header, LanguageSwitcher } from './client-components';
import { PageEntrance } from './motion';

export { GalleryGrid, Header };

export function StockImage({
  asset,
  alt,
  label,
  className = '',
  preload = false,
  sizes = '(max-width: 760px) 100vw, 60vw',
}: {
  asset: ImageAsset;
  alt?: string;
  label?: string;
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  return (
    <>
      <Image
        className={className}
        src={asset.src}
        alt={alt ?? asset.alt}
        width={asset.width}
        height={asset.height}
        preload={preload}
        sizes={sizes}
      />
      {asset.isPlaceholder && (label ?? asset.placeholderLabel) && (
        <span className="stock-label">{label ?? asset.placeholderLabel}</span>
      )}
    </>
  );
}

export function Footer({ locale }: { locale: AppLocale }) {
  const year = new Date().getFullYear();
  const t = getSiteMessages(locale);

  return (
    <footer>
      <div className="kw-container footer-grid">
        <div>
          <div className="footer-brand">
            <Image src="/images/knight-warriors-logo-sm.webp" alt="" width={62} height={62} />
            <span>
              <strong>{t.site.brandLine1}</strong>
              <small>{t.site.brandLine2}</small>
            </span>
          </div>
          <p className="footer-about">{t.footer.aboutText}</p>
          <div className="footer-lang">
            <LanguageSwitcher locale={locale} label={t.nav.languageSwitcherLabel} />
          </div>
        </div>
        <div>
          <h2 className="footer-heading">{t.footer.explore}</h2>
          <ul>
            <li><Link href={localizedPath(locale, 'about')}>{t.footer.aboutLink}</Link></li>
            <li><Link href={localizedPath(locale, 'programmes')}>{t.footer.programmesLink}</Link></li>
            <li><Link href={localizedPath(locale, 'coaches')}>{t.footer.coachesLink}</Link></li>
            <li><Link href={localizedPath(locale, 'branches')}>{t.footer.branchesLink}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">{t.footer.discover}</h2>
          <ul>
            <li><Link href={localizedPath(locale, 'events')}>{t.footer.eventsLink}</Link></li>
            <li><Link href={localizedPath(locale, 'achievements')}>{t.footer.achievementsLink}</Link></li>
            <li><Link href={localizedPath(locale, 'gallery')}>{t.footer.galleryLink}</Link></li>
            <li><Link href={localizedPath(locale, 'news')}>{t.footer.newsLink}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">{t.footer.talk}</h2>
          <ul>
            <li><a href={`tel:${academy.phones[0].replaceAll(' ', '')}`}>{academy.phones[0]}</a></li>
            <li><a href={`tel:${academy.phones[1].replaceAll(' ', '')}`}>{academy.phones[1]}</a></li>
            <li>
              <a href={waLink(0)}>{t.footer.whatsapp1}</a> · <a href={waLink(1)}>{t.footer.whatsapp2}</a>
            </li>
            <li><a href={`mailto:${academy.email}`}>{academy.email}</a></li>
            <li><Link href={localizedPath(locale, 'privacy')}>{t.footer.privacyLink}</Link></li>
          </ul>
        </div>
      </div>
      <div className="kw-container footer-bottom">
        <span>{t.footer.copyright.replace('{year}', String(year))}</span>
        <span>{t.footer.phaseNote}</span>
      </div>
    </footer>
  );
}

export function SiteChrome({
  locale,
  children,
  currentPath = '',
}: {
  locale: AppLocale;
  children: React.ReactNode;
  currentPath?: string;
}) {
  const t = getSiteMessages(locale);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.site.skipToContent}
      </a>
      <Header
        locale={locale}
        currentPath={currentPath}
        labels={{
          about: t.nav.about,
          programmes: t.nav.programmes,
          coaches: t.nav.coaches,
          branches: t.nav.branches,
          events: t.nav.events,
          gallery: t.nav.gallery,
          enquireNow: t.nav.enquireNow,
          primaryLabel: t.nav.primaryLabel,
          mobileLabel: t.nav.mobileLabel,
          homeAria: t.nav.homeAria,
          openMenu: t.nav.openMenu,
          closeMenu: t.nav.closeMenu,
          languageSwitcherLabel: t.nav.languageSwitcherLabel,
          brandLine1: t.site.brandLine1,
          brandLine2: t.site.brandLine2,
        }}
      />
      <main id="main-content">
        <PageEntrance>{children}</PageEntrance>
      </main>
      <Footer locale={locale} />
    </>
  );
}
