import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://knightwarriors.lk'),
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
    images: [{ url: '/images/placeholders/stock-students-coaching.webp', width: 1200, height: 800, alt: 'Stock photo placeholder — chess coaching' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
