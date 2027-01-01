import { Manrope, Noto_Sans_Sinhala } from 'next/font/google';
import { LocalizedGlobalNotFound } from './global-not-found-client';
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

export default function GlobalNotFound() {
  return (
    <html lang="en-LK" className={`${manrope.variable} ${notoSansSinhala.variable}`}>
      <body>
        <LocalizedGlobalNotFound />
      </body>
    </html>
  );
}
