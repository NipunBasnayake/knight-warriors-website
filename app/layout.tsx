import type { Metadata } from 'next';
import { Manrope, Noto_Sans_Sinhala } from 'next/font/google';
import { academy, allowIndexing, images, siteUrl } from './content';
import { MotionProvider, ScrollProgress } from './motion';
import './globals.css';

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Knight Warriors Chess Academy',
    template: '%s | Knight Warriors Chess Academy',
  },
  description: 'Knight Warriors Chess Academy — a living reflection of excellence in the game of the wise.',
  applicationName: 'Knight Warriors Chess Academy',
  keywords: ['chess academy', 'chess coaching', 'Nattandiya', 'Puttalam District', 'Sri Lanka chess'],
  openGraph: {
    type: 'website',
    locale: 'en_LK',
    siteName: 'Knight Warriors Chess Academy',
    title: 'Knight Warriors Chess Academy',
    description: 'Think beyond the board with physical and online chess coaching.',
    images: [
      {
        url: images.students.src,
        width: images.students.width,
        height: images.students.height,
        alt: 'Stock photo placeholder — chess coaching',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'SportsOrganization',
  name: academy.name,
  description: academy.tagline,
  url: siteUrl,
  foundingDate: String(academy.established),
  sport: 'Chess',
  email: academy.email,
  telephone: academy.phones,
  knowsLanguage: academy.languages,
  areaServed: academy.primaryArea,
  address: {
    '@type': 'PostalAddress',
    addressLocality: academy.mainLocation,
    addressCountry: 'LK',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${notoSansSinhala.variable}`}>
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
