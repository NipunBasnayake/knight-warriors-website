import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Manrope, Noto_Sans_Sinhala } from 'next/font/google';
import { setRequestLocale } from 'next-intl/server';
import { academy, allowIndexing, images, siteUrl } from '../content';
import { htmlLangMap, isAppLocale, ogLocaleMap, routing } from '../i18n/routing';
import { getSiteMessages } from '../messages';
import { MotionProvider, ScrollProgress } from '../motion';
import '../globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const notoSansSinhala = Noto_Sans_Sinhala({
  subsets: ['sinhala'],
  weight: ['400', '600', '700'],
  variable: '--font-sinhala',
  display: 'swap',
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isAppLocale(rawLocale) ? rawLocale : routing.defaultLocale;
  const t = getSiteMessages(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t.site.defaultTitle,
      template: `%s | ${t.site.name}`,
    },
    description: t.site.defaultDescription,
    applicationName: t.site.name,
    keywords: [
      'chess academy',
      'chess coaching',
      'Nattandiya',
      'Puttalam District',
      'Sri Lanka chess',
      'චෙස් ඇකඩමිය',
      'චෙස් පුහුණුව',
    ],
    openGraph: {
      type: 'website',
      locale: ogLocaleMap[locale],
      alternateLocale: locale === 'en' ? ['si_LK'] : ['en_LK'],
      siteName: t.site.name,
      title: t.site.defaultTitle,
      description: t.site.ogDefaultDescription,
      images: [
        {
          url: images.students.src,
          width: images.students.width,
          height: images.students.height,
          alt: t.site.ogImageAlt,
        },
      ],
    },
    twitter: { card: 'summary_large_image' },
    robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale: rawLocale } = await params;
  if (!isAppLocale(rawLocale)) notFound();

  setRequestLocale(rawLocale);
  const t = getSiteMessages(rawLocale);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SportsOrganization',
    name: academy.name,
    description: t.site.tagline,
    inLanguage: htmlLangMap[rawLocale],
    url: rawLocale === 'en' ? `${siteUrl}/` : `${siteUrl}/${rawLocale}`,
    foundingDate: String(academy.established),
    sport: 'Chess',
    email: academy.email,
    telephone: academy.phones,
    knowsLanguage: academy.languages,
    areaServed: t.site.primaryArea,
    address: {
      '@type': 'PostalAddress',
      addressLocality: t.site.mainLocation,
      addressCountry: 'LK',
    },
  };

  return (
    <html lang={htmlLangMap[rawLocale]} className={`${manrope.variable} ${notoSansSinhala.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }}
        />
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
