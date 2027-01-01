import createMiddleware from 'next-intl/middleware';
import { routing } from './app/i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Ignore API routes, Next.js internals, Vercel internals, and static files with extensions
  // (images, fonts, favicon, robots.txt, sitemap.xml, manifest.webmanifest).
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\..*).*)'],
};
