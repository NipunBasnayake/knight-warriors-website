import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { GalleryGrid, SiteChrome, StockImage } from '../../components';
import { academy, albums, branches, coaches, images, programmes, sampleEvents, waLink } from '../../content';
import { alternateLanguages, isAppLocale, localizedPath, ogLocaleMap, routing, type AppLocale } from '../../i18n/routing';
import { getSiteMessages, type SiteMessages } from '../../messages';
import { CountUp, HeroKnightPath, ImageReveal, Reveal, StaggerGrid, StaggerItem } from '../../motion';

export const dynamicParams = false;

type Props = { params: Promise<{ locale: string; slug?: string[] }> };

const routes = [
  '',
  'about',
  'programmes',
  ...programmes.map((item) => `programmes/${item.slug}`),
  'coaches',
  ...coaches.map((item) => `coaches/${item.slug}`),
  'branches',
  ...branches.map((item) => `branches/${item.slug}`),
  'achievements',
  'achievements/verified-records',
  'events',
  ...sampleEvents.map((item) => `events/${item.slug}`),
  'gallery',
  ...albums.map((item) => `gallery/${item.slug}`),
  'news',
  'news/academy-note',
  'contact',
  'privacy',
];

const draftOnlyRoutes = new Set(['achievements/verified-records', 'news/academy-note']);

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    routes.map((route) => ({ locale, slug: route ? route.split('/') : [] }))
  );
}

const scheduleDays: Array<{ key: keyof SiteMessages['schedule']['days']; branchSlug: keyof SiteMessages['branches']['names']; time: string }> = [
  { key: 'monday', branchSlug: 'nattandiya', time: '4:00–6:00 PM' },
  { key: 'tuesday', branchSlug: 'dankotuwa', time: '4:00–6:00 PM' },
  { key: 'wednesday', branchSlug: 'kirimatiyana', time: '4:00–6:00 PM' },
  { key: 'thursday', branchSlug: 'botalegama', time: '4:00–6:00 PM' },
  { key: 'friday', branchSlug: 'mahawewa', time: '4:00–6:00 PM' },
  { key: 'saturday', branchSlug: 'lunuwila', time: '9:00–11:00 AM' },
  { key: 'sunday', branchSlug: 'negombo', time: '9:00–11:00 AM' },
];

type ImageKey = keyof SiteMessages['images']['alt'];

function getImageKey(asset: (typeof images)[string]): ImageKey {
  if (asset === images.students) return 'students';
  if (asset === images.classroom) return 'classroom';
  if (asset === images.tournament) return 'tournament';
  if (asset === images.overview) return 'overview';
  if (asset === images.greyPieces) return 'greyPieces';
  return 'darkPieces';
}

function getStockLabel(asset: (typeof images)[string], t: SiteMessages): string | undefined {
  if (!asset.isPlaceholder) return undefined;
  return asset === images.greyPieces || asset === images.darkPieces
    ? t.images.stockFailedLabel
    : t.images.stockLabel;
}

function getPageMeta(locale: AppLocale, slug?: string[]): { title: string; description: string; path: string; noindex?: boolean } {
  const t = getSiteMessages(locale);
  const parts = slug ?? [];
  const path = parts.join('/');

  const staticMeta: Record<string, { title: string; description: string; noindex?: boolean }> = {
    '': { title: t.meta.homeTitle, description: t.site.defaultDescription },
    about: { title: t.meta.aboutTitle, description: t.about.description },
    programmes: { title: t.meta.programmesTitle, description: t.programmes.description },
    coaches: { title: t.meta.coachesTitle, description: t.coaches.description },
    branches: { title: t.meta.branchesTitle, description: t.branches.description },
    achievements: { title: t.meta.achievementsTitle, description: t.achievements.description },
    'achievements/verified-records': { title: t.meta.achievementDetailTitle, description: t.achievements.detailDescription, noindex: true },
    events: { title: t.meta.eventsTitle, description: t.events.description },
    gallery: { title: t.meta.galleryTitle, description: t.gallery.description },
    news: { title: t.meta.newsTitle, description: t.news.description },
    'news/academy-note': { title: t.meta.newsDetailTitle, description: t.news.detailDescription, noindex: true },
    contact: { title: t.meta.contactTitle, description: t.contact.description },
    privacy: { title: t.meta.privacyTitle, description: t.privacy.description },
  };

  if (path in staticMeta) return { ...staticMeta[path], path };

  if (parts.length === 2) {
    const [section, itemSlug] = parts;
    if (section === 'programmes') {
      const item = programmes.find((p) => p.slug === itemSlug);
      if (item) {
        const locItem = t.programmes.items[item.slug as keyof SiteMessages['programmes']['items']];
        return {
          title: locItem.title,
          description: t.meta.programmeDesc.replace('{title}', locItem.title),
          path,
        };
      }
    }
    if (section === 'coaches') {
      const item = coaches.find((c) => c.slug === itemSlug);
      if (item) {
        return {
          title: `${item.name} — ${t.meta.coachDetailSuffix}`,
          description: t.meta.coachDesc.replace('{name}', item.name).replace('{credentials}', item.credentials),
          path,
        };
      }
    }
    if (section === 'branches') {
      const item = branches.find((b) => b.slug === itemSlug);
      if (item) {
        const name = t.branches.names[item.slug as keyof SiteMessages['branches']['names']];
        return {
          title: `${name} ${t.meta.branchDetailSuffix}`,
          description: t.meta.branchDesc.replace('{name}', name),
          path,
        };
      }
    }
    if (section === 'events') {
      const item = sampleEvents.find((e) => e.slug === itemSlug);
      if (item) {
        const locItem = t.events.items[item.slug as keyof SiteMessages['events']['items']];
        return {
          title: locItem.title,
          description: t.meta.eventDesc.replace('{title}', locItem.title),
          path,
        };
      }
    }
    if (section === 'gallery') {
      const item = albums.find((a) => a.slug === itemSlug);
      if (item) {
        const locItem = t.gallery.items[item.slug as keyof SiteMessages['gallery']['items']];
        return {
          title: locItem.title,
          description: t.meta.galleryDesc.replace('{title}', locItem.title),
          path,
        };
      }
    }
  }

  return {
    title: t.meta.notFoundTitle,
    description: t.meta.notFoundDesc,
    path,
    noindex: true,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isAppLocale(rawLocale) ? rawLocale : routing.defaultLocale;
  setRequestLocale(locale);
  const t = getSiteMessages(locale);
  const meta = getPageMeta(locale, slug);
  const canonicalPath = localizedPath(locale, meta.path);

  const ogImage = {
    url: images.students.src,
    width: images.students.width,
    height: images.students.height,
    alt: t.site.ogImageAlt,
  };

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: canonicalPath,
      languages: alternateLanguages(meta.path),
    },
    openGraph: {
      type: 'website',
      locale: ogLocaleMap[locale],
      alternateLocale: locale === 'en' ? ['si_LK'] : ['en_LK'],
      siteName: t.site.name,
      title: `${meta.title} | ${t.site.name}`,
      description: meta.description,
      url: canonicalPath,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${meta.title} | ${t.site.name}`,
      description: meta.description,
      images: [images.students.src],
    },
    ...(meta.noindex || draftOnlyRoutes.has(meta.path)
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className="kw-eyebrow" style={dark ? { color: '#a9d8f4' } : undefined}>
      {children}
    </span>
  );
}

function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-hero">
      <div className="kw-container">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

function CTA({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <section className="cta-section">
      <div className="kw-container">
        <Reveal className="cta-card">
          <div className="cta-copy">
            <h2>{t.cta.title}</h2>
            <p>{t.cta.body}</p>
          </div>
          <Link className="kw-button kw-button-light" href={localizedPath(locale, 'contact')}>
            {t.cta.button} <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Schedule({ t, headingAs = 'h3' }: { t: SiteMessages; headingAs?: 'h2' | 'h3' }) {
  const Heading = headingAs;
  return (
    <div className="schedule-card">
      <Heading className="schedule-heading">{t.schedule.title}</Heading>
      <p>{t.schedule.subtitle}</p>
      {scheduleDays.map((row) => (
        <div className="schedule-row" key={row.key}>
          <strong>{t.schedule.days[row.key]}</strong>
          <span>
            {t.branches.names[row.branchSlug]} · {row.time}
          </span>
        </div>
      ))}
      <p className="sample-note" style={{ marginTop: 18 }}>
        {t.schedule.footnote}
      </p>
    </div>
  );
}

function Home({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/">
      <section className="hero">
        <div className="kw-container hero-grid">
          <div className="hero-copy">
            <Eyebrow dark>{t.home.eyebrow}</Eyebrow>
            <h1>
              {t.home.titlePrefix} <em>{t.home.titleAccent}</em>
            </h1>
            <p className="hero-lead">{t.home.lead}</p>
            <div className="hero-actions">
              <Link className="kw-button kw-button-primary" href={localizedPath(locale, 'contact')}>
                {t.home.primaryCta} <span aria-hidden="true">↗</span>
              </Link>
              <Link className="kw-button kw-button-outline" href={localizedPath(locale, 'programmes')}>
                {t.home.secondaryCta}
              </Link>
            </div>
            <p className="hero-note">{t.home.heroNote}</p>
          </div>
          <div className="hero-art">
            <HeroKnightPath />
            <figure className="hero-photo main">
              <StockImage
                asset={images.students}
                alt={t.images.alt.students}
                label={t.images.stockLabel}
                preload
                sizes="(max-width: 760px) 80vw, 40vw"
              />
            </figure>
            <figure className="hero-photo secondary">
              <StockImage
                asset={images.classroom}
                alt={t.images.alt.classroom}
                label={t.images.stockLabel}
                sizes="(max-width: 760px) 45vw, 22vw"
              />
            </figure>
            <div className="hero-stamp">
              <strong>2015</strong>
              <span>{t.home.stampLabel}</span>
            </div>
          </div>
        </div>
        <div className="hero-curtain" aria-hidden="true">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0 35 C270 95 380 10 640 42 C910 76 1100 88 1440 22 L1440 100 L0 100 Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      <section className="facts" aria-label={t.home.factsAria}>
        <div className="kw-container facts-inner">
          <div className="fact">
            <strong>2015</strong>
            <span>{t.home.factEstablished}</span>
          </div>
          <div className="fact">
            <strong><CountUp target={7} /></strong>
            <span>{t.home.factLocations}</span>
          </div>
          <div className="fact">
            <strong className="fact-lang">
              <span lang="si">සිං</span> / EN
            </strong>
            <span>{t.home.factLanguages}</span>
          </div>
          <div className="fact">
            <strong>{t.home.factModesValue}</strong>
            <span>{t.home.factModes}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="kw-container about-grid">
          <ImageReveal className="about-visual">
            <div className="about-image">
              <StockImage
                asset={images.classroom}
                alt={t.images.alt.classroom}
                label={t.images.stockLabel}
                sizes="(max-width: 760px) 92vw, 45vw"
              />
            </div>
            <div className="about-caption">
              <strong>{t.home.aboutCaptionTitle}</strong>
              <span>{t.home.aboutCaptionSub}</span>
            </div>
          </ImageReveal>
          <Reveal className="about-copy" delay={0.08}>
            <Eyebrow>{t.home.aboutEyebrow}</Eyebrow>
            <h2>{t.home.aboutTitle}</h2>
            <p>{t.home.aboutBody}</p>
            <div className="values">
              {t.values.slice(0, 4).map((value) => (
                <div className="value" key={value}>
                  <b aria-hidden="true">✓</b>
                  {value}
                </div>
              ))}
            </div>
            <p className="sample-note" style={{ marginBottom: 16 }}>
              {t.home.valuesNote}
            </p>
            <ArrowLink href={localizedPath(locale, 'about')}>{t.home.aboutLink}</ArrowLink>
          </Reveal>
        </div>
      </section>

      <section className="section section-paper">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>{t.home.programmesEyebrow}</Eyebrow>
            <h2>{t.home.programmesTitle}</h2>
            <p>{t.home.programmesLead}</p>
          </Reveal>
          <StaggerGrid className="program-grid">
            {programmes.map((programme) => {
              const locItem = t.programmes.items[programme.slug as keyof SiteMessages['programmes']['items']];
              return (
                <StaggerItem key={programme.slug}>
                  <article className="program-card">
                    <div className="program-icon" aria-hidden="true">
                      {programme.icon}
                    </div>
                    <h3>{locItem.title}</h3>
                    <p>{locItem.summary}</p>
                    <ArrowLink href={localizedPath(locale, `programmes/${programme.slug}`)}>
                      {t.home.viewProgramme}
                    </ArrowLink>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <section className="section">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>{t.home.coachesEyebrow}</Eyebrow>
            <h2>{t.home.coachesTitle}</h2>
            <p>{t.home.coachesLead}</p>
          </Reveal>
          <StaggerGrid className="coach-grid" stagger={0.08}>
            {coaches.map((coach) => {
              const locItem = t.coaches.items[coach.slug as keyof SiteMessages['coaches']['items']];
              return (
                <StaggerItem key={coach.slug}>
                  <article className="coach-card">
                    <div className="coach-avatar" aria-hidden="true">
                      {coach.initials}
                    </div>
                    <div className="coach-info">
                      <span className="coach-role">{locItem.role}</span>
                      <h3>{coach.name}</h3>
                      <p>{coach.credentials}</p>
                      <p className="sample-note">{t.home.coachConfirmNote}</p>
                      <ArrowLink href={localizedPath(locale, `coaches/${coach.slug}`)}>
                        {t.home.viewProfile}
                      </ArrowLink>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <section className="achievement-band">
        <div className="kw-container achievement-inner">
          <Reveal>
            <Eyebrow dark>{t.home.achievementsEyebrow}</Eyebrow>
            <h2>{t.home.achievementsTitle}</h2>
            <p>{t.home.achievementsBody}</p>
            <ArrowLink href={localizedPath(locale, 'achievements')}>
              {t.home.achievementsLink}
            </ArrowLink>
          </Reveal>
          <ImageReveal className="achievement-photos" delay={0.1}>
            <figure>
              <StockImage
                asset={images.tournament}
                alt={t.images.alt.tournament}
                label={t.images.stockLabel}
                sizes="(max-width: 760px) 52vw, 30vw"
              />
            </figure>
            <figure>
              <StockImage
                asset={images.overview}
                alt={t.images.alt.overview}
                label={t.images.stockLabel}
                sizes="(max-width: 760px) 45vw, 24vw"
              />
            </figure>
            <figure>
              <StockImage
                asset={images.greyPieces}
                alt={t.images.alt.greyPieces}
                label={t.images.stockFailedLabel}
                sizes="(max-width: 760px) 45vw, 24vw"
              />
            </figure>
          </ImageReveal>
        </div>
      </section>

      <section className="section">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>{t.home.eventsEyebrow}</Eyebrow>
            <h2>{t.home.eventsTitle}</h2>
            <p>{t.home.eventsLead}</p>
          </Reveal>
          <StaggerGrid className="event-grid">
            {sampleEvents.map((event) => {
              const locItem = t.events.items[event.slug as keyof SiteMessages['events']['items']];
              const imgKey = getImageKey(event.image);
              return (
                <StaggerItem key={event.slug}>
                  <article className="event-card">
                    <div className="event-image">
                      <StockImage
                        asset={event.image}
                        alt={t.images.alt[imgKey]}
                        label={getStockLabel(event.image, t)}
                        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="event-copy">
                      <span className="event-tag">{t.home.sampleEventTag}</span>
                      <h3>{locItem.title}</h3>
                      <p>{locItem.note}</p>
                      <ArrowLink href={localizedPath(locale, `events/${event.slug}`)}>
                        {t.home.eventDetails}
                      </ArrowLink>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <section className="section section-paper">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>{t.home.galleryEyebrow}</Eyebrow>
            <h2>{t.home.galleryTitle}</h2>
            <p>{t.home.galleryLead}</p>
          </Reveal>
          <div className="gallery-grid">
            {albums.slice(0, 5).map((album) => {
              const locItem = t.gallery.items[album.slug as keyof SiteMessages['gallery']['items']];
              const imgKey = getImageKey(album.image);
              return (
                <Link href={localizedPath(locale, `gallery/${album.slug}`)} className="gallery-item" key={album.slug}>
                  <StockImage
                    asset={album.image}
                    alt={t.images.alt[imgKey]}
                    label={getStockLabel(album.image, t)}
                    sizes="(max-width: 440px) 100vw, (max-width: 760px) 50vw, 33vw"
                  />
                  <span className="gallery-overlay">
                    <strong>{locItem.title}</strong>
                    <span>{t.home.albumPreview}</span>
                  </span>
                </Link>
              );
            })}
          </div>
          <div style={{ marginTop: 25 }}>
            <ArrowLink href={localizedPath(locale, 'gallery')}>{t.home.viewAllAlbums}</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section branches">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>{t.home.branchesEyebrow}</Eyebrow>
            <h2>{t.home.branchesTitle}</h2>
            <p>{t.home.branchesLead}</p>
          </Reveal>
          <div className="branch-layout">
            <StaggerGrid className="branch-grid" stagger={0.045}>
              {branches.map((branch) => {
                const name = t.branches.names[branch.slug as keyof SiteMessages['branches']['names']];
                return (
                  <StaggerItem key={branch.slug}>
                    <Link href={localizedPath(locale, `branches/${branch.slug}`)} className="branch-card">
                      <i aria-hidden="true" />
                      <span>{name}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
            <Reveal delay={0.1}>
              <Schedule t={t} />
            </Reveal>
          </div>
        </div>
      </section>

      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function About({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/about">
      <PageHero eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.description} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container about-grid">
            <ImageReveal className="about-visual">
              <div className="about-image">
                <StockImage
                  asset={images.classroom}
                  alt={t.images.alt.classroom}
                  label={t.images.stockLabel}
                  sizes="(max-width: 760px) 92vw, 45vw"
                />
              </div>
              <div className="about-caption">
                <strong>{t.about.captionTitle}</strong>
                <span>{t.about.captionSub}</span>
              </div>
            </ImageReveal>
            <Reveal className="about-copy" delay={0.08}>
              <Eyebrow>{t.about.storyEyebrow}</Eyebrow>
              <h2>{t.about.storyTitle}</h2>
              <p>{t.about.storyP1}</p>
              <p>{t.about.storyP2}</p>
            </Reveal>
          </div>
        </section>
        <section className="section section-paper">
          <div className="kw-container detail-grid">
            <div>
              <div className="prose">
                <span className="status-note">{t.about.draftBadge}</span>
                <h2>{t.about.visionTitle}</h2>
                <p>{t.about.visionBody}</p>
              </div>
              <div className="prose">
                <span className="status-note">{t.about.draftBadge}</span>
                <h2>{t.about.missionTitle}</h2>
                <p>{t.about.missionBody}</p>
              </div>
            </div>
            <aside className="detail-aside">
              <h3>{t.about.valuesTitle}</h3>
              <ul>
                {t.values.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
              <p className="sample-note">{t.about.valuesDraftNote}</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Programmes({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/programmes">
      <PageHero eyebrow={t.programmes.eyebrow} title={t.programmes.title} description={t.programmes.description} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container">
            <StaggerGrid className="program-grid">
              {programmes.map((programme) => {
                const locItem = t.programmes.items[programme.slug as keyof SiteMessages['programmes']['items']];
                return (
                  <StaggerItem key={programme.slug}>
                    <article className="program-card">
                      <span className="status-note">{t.programmes.sampleBadge}</span>
                      <div className="program-icon" aria-hidden="true">
                        {programme.icon}
                      </div>
                      <h2 className="card-heading">{locItem.title}</h2>
                      <p>{locItem.summary}</p>
                      <p className="sample-note">{locItem.format}</p>
                      <ArrowLink href={localizedPath(locale, `programmes/${programme.slug}`)}>
                        {t.programmes.detailsLink}
                      </ArrowLink>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function ProgrammeDetail({ locale, t, programme }: { locale: AppLocale; t: SiteMessages; programme: (typeof programmes)[number] }) {
  const locItem = t.programmes.items[programme.slug as keyof SiteMessages['programmes']['items']];
  return (
    <SiteChrome locale={locale} currentPath="/programmes">
      <PageHero eyebrow={t.programmes.detailEyebrow} title={locItem.title} description={t.programmes.detailDescription} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <span className="status-note">{t.programmes.detailBadge}</span>
              <h2>{t.programmes.detailHeading}</h2>
              <p>{locItem.summary}</p>
              <p>{t.programmes.detailBody}</p>
              <h2 style={{ marginTop: 40 }}>{t.programmes.confirmedHeading}</h2>
              <p>{t.programmes.confirmedBody}</p>
            </div>
            <aside className="detail-aside">
              <h3>{t.programmes.snapshotTitle}</h3>
              <ul>
                <li>{locItem.format}</li>
                <li>{t.programmes.languagesItem}</li>
                <li>{t.programmes.feesItem}</li>
                <li>{t.programmes.statusItem}</li>
              </ul>
              <Link className="kw-button kw-button-primary" href={localizedPath(locale, 'contact')}>
                {t.programmes.askButton}
              </Link>
            </aside>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Coaches({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/coaches">
      <PageHero eyebrow={t.coaches.eyebrow} title={t.coaches.title} description={t.coaches.description} />
      <div className="page-body">
        <section className="section">
          <StaggerGrid className="kw-container coach-grid" stagger={0.08}>
            {coaches.map((coach) => {
              const locItem = t.coaches.items[coach.slug as keyof SiteMessages['coaches']['items']];
              return (
                <StaggerItem key={coach.slug}>
                  <article className="coach-card">
                    <div className="coach-avatar" aria-hidden="true">
                      {coach.initials}
                    </div>
                    <div className="coach-info">
                      <span className="coach-role">{locItem.role}</span>
                      <h2 className="coach-heading">{coach.name}</h2>
                      <p>{coach.credentials}</p>
                      <p className="sample-note">{t.coaches.confirmNote}</p>
                      <ArrowLink href={localizedPath(locale, `coaches/${coach.slug}`)}>
                        {t.coaches.viewProfile}
                      </ArrowLink>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function CoachDetail({ locale, t, coach }: { locale: AppLocale; t: SiteMessages; coach: (typeof coaches)[number] }) {
  const locItem = t.coaches.items[coach.slug as keyof SiteMessages['coaches']['items']];
  return (
    <SiteChrome locale={locale} currentPath="/coaches">
      <PageHero eyebrow={t.coaches.detailEyebrow} title={coach.name} description={locItem.role} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <div className="coach-avatar" aria-hidden="true" style={{ width: 160, height: 160, borderRadius: 24, marginBottom: 28 }}>
                {coach.initials}
              </div>
              <h2>{t.coaches.roleLabel}</h2>
              <p>{locItem.bio}</p>
              <p>
                {t.coaches.credentialsLead} <strong>{coach.credentials}</strong>.
              </p>
            </div>
            <aside className="detail-aside">
              <h3>{t.coaches.statusTitle}</h3>
              <ul>
                <li>{t.coaches.statusName}</li>
                <li>{t.coaches.statusRole}</li>
                <li>{t.coaches.statusCredentials}</li>
                <li>{t.coaches.statusPortrait}</li>
                <li>{t.coaches.statusFide}</li>
              </ul>
              <p className="sample-note">{t.coaches.noHeadCoachNote}</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Branches({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/branches">
      <PageHero eyebrow={t.branches.eyebrow} title={t.branches.title} description={t.branches.description} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container branch-layout">
            <StaggerGrid className="branch-grid" stagger={0.045}>
              {branches.map((branch) => {
                const name = t.branches.names[branch.slug as keyof SiteMessages['branches']['names']];
                return (
                  <StaggerItem key={branch.slug}>
                    <Link href={localizedPath(locale, `branches/${branch.slug}`)} className="branch-card">
                      <i aria-hidden="true" />
                      <span>{name}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
            <Reveal delay={0.1}>
              <Schedule t={t} headingAs="h2" />
            </Reveal>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function BranchDetail({ locale, t, branch }: { locale: AppLocale; t: SiteMessages; branch: (typeof branches)[number] }) {
  const name = t.branches.names[branch.slug as keyof SiteMessages['branches']['names']];
  return (
    <SiteChrome locale={locale} currentPath="/branches">
      <PageHero eyebrow={t.branches.detailEyebrow} title={name} description={t.branches.detailDescription} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <h2>{t.branches.detailHeading}</h2>
              <p>{t.branches.detailBody.replace('{branch}', name)}</p>
              <Link className="kw-button kw-button-primary" href={localizedPath(locale, 'contact')}>
                {t.branches.askDirections}
              </Link>
            </div>
            <aside className="detail-aside">
              <h3>{t.branches.infoTitle}</h3>
              <ul>
                <li>{t.branches.infoLocation.replace('{branch}', name)}</li>
                <li>{t.branches.infoDistrict}</li>
                <li>{t.branches.infoProgrammes}</li>
                <li>{t.branches.infoSessions}</li>
              </ul>
              <p className="sample-note">{t.branches.noInventedNote}</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Events({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/events">
      <PageHero eyebrow={t.events.eyebrow} title={t.events.title} description={t.events.description} />
      <div className="page-body">
        <section className="section">
          <StaggerGrid className="kw-container event-grid">
            {sampleEvents.map((event) => {
              const locItem = t.events.items[event.slug as keyof SiteMessages['events']['items']];
              const imgKey = getImageKey(event.image);
              return (
                <StaggerItem key={event.slug}>
                  <article className="event-card">
                    <div className="event-image">
                      <StockImage
                        asset={event.image}
                        alt={t.images.alt[imgKey]}
                        label={getStockLabel(event.image, t)}
                        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="event-copy">
                      <span className="event-tag">{t.events.sampleTag}</span>
                      <h2 className="event-heading">{locItem.title}</h2>
                      <p>{locItem.note}</p>
                      <ArrowLink href={localizedPath(locale, `events/${event.slug}`)}>
                        {t.events.viewPage}
                      </ArrowLink>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function EventDetail({ locale, t, event }: { locale: AppLocale; t: SiteMessages; event: (typeof sampleEvents)[number] }) {
  const locItem = t.events.items[event.slug as keyof SiteMessages['events']['items']];
  const imgKey = getImageKey(event.image);
  return (
    <SiteChrome locale={locale} currentPath="/events">
      <PageHero eyebrow={t.events.detailEyebrow} title={locItem.title} description={t.events.detailDescription} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="detail-photo">
              <StockImage
                asset={event.image}
                alt={t.images.alt[imgKey]}
                label={getStockLabel(event.image, t)}
                sizes="(max-width: 760px) 100vw, 55vw"
              />
            </div>
            <aside className="detail-aside">
              <h2>{t.events.tbaTitle}</h2>
              <ul>
                <li>{t.events.tbaDate}</li>
                <li>{t.events.tbaVenue}</li>
                <li>{t.events.tbaRegistration}</li>
                <li>{t.events.tbaFee}</li>
                <li>{t.events.tbaRules}</li>
              </ul>
              <p className="sample-note">{t.events.sampleNote}</p>
              <Link className="kw-button kw-button-primary" href={localizedPath(locale, 'contact')}>
                {t.events.contactButton}
              </Link>
            </aside>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Gallery({ locale, t, albumSlug }: { locale: AppLocale; t: SiteMessages; albumSlug?: string }) {
  const album = albums.find((item) => item.slug === albumSlug);
  if (albumSlug && !album) notFound();

  const localizedAlbums = albums.map((item) => {
    const locItem = t.gallery.items[item.slug as keyof SiteMessages['gallery']['items']];
    const imgKey = getImageKey(item.image);
    return {
      slug: item.slug,
      title: locItem.title,
      category: t.gallery.categories[locItem.category as keyof SiteMessages['gallery']['categories']],
      alt: t.images.alt[imgKey],
      placeholderLabel: getStockLabel(item.image, t),
      image: item.image,
    };
  });

  const activeAlbum = album ? localizedAlbums.find((a) => a.slug === album.slug) : undefined;

  return (
    <SiteChrome locale={locale} currentPath="/gallery">
      <PageHero
        eyebrow={t.gallery.eyebrow}
        title={activeAlbum ? activeAlbum.title : t.gallery.title}
        description={t.gallery.description}
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container">
            {activeAlbum ? (
              <>
                <div className="filter-note">
                  {t.gallery.albumMeta.replace('{category}', activeAlbum.category)}
                </div>
                <div className="detail-photo">
                  <StockImage
                    asset={activeAlbum.image}
                    alt={activeAlbum.alt}
                    label={activeAlbum.placeholderLabel}
                    sizes="(max-width: 760px) 100vw, 80vw"
                  />
                </div>
                <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
                  <p className="sample-note" style={{ margin: 0 }}>
                    {t.gallery.placeholderNote}
                  </p>
                  <ArrowLink href={localizedPath(locale, 'gallery')}>{t.gallery.backToAlbums}</ArrowLink>
                </div>
              </>
            ) : (
              <GalleryGrid
                locale={locale}
                items={localizedAlbums}
                labels={{
                  openLightbox: t.gallery.openLightbox,
                  openViewerAria: t.gallery.openViewerAria,
                  albumPage: t.gallery.albumPage,
                  closeViewer: t.gallery.closeViewer,
                  previousImage: t.gallery.previousImage,
                  nextImage: t.gallery.nextImage,
                  viewAlbum: t.gallery.viewAlbum,
                }}
              />
            )}
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Achievements({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/achievements">
      <PageHero eyebrow={t.achievements.eyebrow} title={t.achievements.title} description={t.achievements.description} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container empty-panel">
            <h2>{t.achievements.emptyTitle}</h2>
            <p style={{ marginBottom: 18 }}>{t.achievements.emptyBody}</p>
            <ArrowLink href={localizedPath(locale, 'achievements/verified-records')}>
              {t.achievements.draftLink}
            </ArrowLink>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function AchievementDetail({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/achievements">
      <PageHero
        eyebrow={t.achievements.detailEyebrow}
        title={t.achievements.detailTitle}
        description={t.achievements.detailDescription}
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container empty-panel">
            <span className="status-note">{t.achievements.detailBadge}</span>
            <h2>{t.achievements.detailHeading}</h2>
            <p>{t.achievements.detailBody}</p>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function News({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/news">
      <PageHero eyebrow={t.news.eyebrow} title={t.news.title} description={t.news.description} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container empty-panel">
            <span className="status-note">{t.news.badge}</span>
            <h2>{t.news.emptyTitle}</h2>
            <p style={{ marginBottom: 18 }}>{t.news.emptyBody}</p>
            <ArrowLink href={localizedPath(locale, 'news/academy-note')}>{t.news.draftLink}</ArrowLink>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function NewsDetail({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/news">
      <PageHero eyebrow={t.news.detailEyebrow} title={t.news.detailTitle} description={t.news.detailDescription} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container content-narrow prose">
            <span className="status-note">{t.news.detailBadge}</span>
            <h2>{t.news.detailHeading}</h2>
            <p>{t.news.detailBody}</p>
            <Link className="kw-button kw-button-primary" href={localizedPath(locale, 'contact')}>
              {t.news.contactButton}
            </Link>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Contact({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/contact">
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} description={t.contact.description} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <h2>{t.contact.heading}</h2>
              <p>{t.contact.body}</p>
              <p>
                <strong>{t.contact.languagesLabel}</strong> {t.site.languagesValue}
                <br />
                <strong>{t.contact.mainLocationLabel}</strong> {t.site.mainLocation}, {t.site.country}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
                <a className="kw-button kw-button-primary" href={waLink(0)}>
                  {t.contact.whatsapp1}
                </a>
                <a className="kw-button kw-button-blue" href={waLink(1)}>
                  {t.contact.whatsapp2}
                </a>
              </div>
            </div>
            <aside className="detail-aside">
              <h3>{t.contact.channelsTitle}</h3>
              <ul>
                <li>
                  <a href={`tel:${academy.phones[0].replaceAll(' ', '')}`}>{academy.phones[0]}</a>
                </li>
                <li>
                  <a href={`tel:${academy.phones[1].replaceAll(' ', '')}`}>{academy.phones[1]}</a>
                </li>
                <li>
                  <a href={`mailto:${academy.email}`}>{academy.email}</a>
                </li>
                <li>{`${t.site.mainLocation}, ${t.site.country}`}</li>
              </ul>
              <p className="sample-note">{t.contact.addressNote}</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

function Privacy({ locale, t }: { locale: AppLocale; t: SiteMessages }) {
  return (
    <SiteChrome locale={locale} currentPath="/privacy">
      <PageHero eyebrow={t.privacy.eyebrow} title={t.privacy.title} description={t.privacy.description} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container content-narrow prose">
            <span className="status-note">{t.privacy.badge}</span>
            <h2>{t.privacy.s1Title}</h2>
            <p>{t.privacy.s1Body}</p>
            <h2>{t.privacy.s2Title}</h2>
            <p>{t.privacy.s2Body}</p>
            <h2>{t.privacy.s3Title}</h2>
            <p>{t.privacy.s3Body}</p>
          </div>
        </section>
      </div>
      <CTA locale={locale} t={t} />
    </SiteChrome>
  );
}

export default async function Page({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  if (!isAppLocale(rawLocale)) notFound();

  setRequestLocale(rawLocale);
  const t = getSiteMessages(rawLocale);
  const parts = slug ?? [];
  const path = parts.join('/');

  if (parts.length === 0) return <Home locale={rawLocale} t={t} />;
  if (path === 'about') return <About locale={rawLocale} t={t} />;
  if (path === 'programmes') return <Programmes locale={rawLocale} t={t} />;
  if (parts.length === 2 && parts[0] === 'programmes') {
    const item = programmes.find((programme) => programme.slug === parts[1]);
    return item ? <ProgrammeDetail locale={rawLocale} t={t} programme={item} /> : notFound();
  }
  if (path === 'coaches') return <Coaches locale={rawLocale} t={t} />;
  if (parts.length === 2 && parts[0] === 'coaches') {
    const item = coaches.find((coach) => coach.slug === parts[1]);
    return item ? <CoachDetail locale={rawLocale} t={t} coach={item} /> : notFound();
  }
  if (path === 'branches') return <Branches locale={rawLocale} t={t} />;
  if (parts.length === 2 && parts[0] === 'branches') {
    const item = branches.find((branch) => branch.slug === parts[1]);
    return item ? <BranchDetail locale={rawLocale} t={t} branch={item} /> : notFound();
  }
  if (path === 'achievements') return <Achievements locale={rawLocale} t={t} />;
  if (path === 'achievements/verified-records') return <AchievementDetail locale={rawLocale} t={t} />;
  if (path === 'events') return <Events locale={rawLocale} t={t} />;
  if (parts.length === 2 && parts[0] === 'events') {
    const item = sampleEvents.find((event) => event.slug === parts[1]);
    return item ? <EventDetail locale={rawLocale} t={t} event={item} /> : notFound();
  }
  if (path === 'gallery') return <Gallery locale={rawLocale} t={t} />;
  if (parts.length === 2 && parts[0] === 'gallery') return <Gallery locale={rawLocale} t={t} albumSlug={parts[1]} />;
  if (path === 'news') return <News locale={rawLocale} t={t} />;
  if (path === 'news/academy-note') return <NewsDetail locale={rawLocale} t={t} />;
  if (path === 'contact') return <Contact locale={rawLocale} t={t} />;
  if (path === 'privacy') return <Privacy locale={rawLocale} t={t} />;
  notFound();
}
