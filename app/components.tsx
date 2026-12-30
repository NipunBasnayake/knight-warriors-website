import Image from 'next/image';
import Link from 'next/link';
import type { ImageAsset } from './content';
import { academy, waLink } from './content';
import { GalleryGrid, Header } from './client-components';
import { PageEntrance } from './motion';

export { GalleryGrid, Header };

export function StockImage({
  asset,
  className = '',
  preload = false,
  sizes = '(max-width: 760px) 100vw, 60vw',
}: {
  asset: ImageAsset;
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  return (
    <>
      <Image
        className={className}
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        preload={preload}
        sizes={sizes}
      />
      {asset.isPlaceholder && <span className="stock-label">{asset.placeholderLabel}</span>}
    </>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="kw-container footer-grid">
        <div>
          <div className="footer-brand">
            <Image src="/images/knight-warriors-logo-sm.webp" alt="" width={62} height={62} />
            <span>
              <strong>KNIGHT WARRIORS</strong>
              <small>CHESS ACADEMY</small>
            </span>
          </div>
          <p className="footer-about">
            {academy.tagline} Physical and online chess coaching from Nattandiya across Puttalam District.
          </p>
        </div>
        <div>
          <h2 className="footer-heading">Explore</h2>
          <ul>
            <li><Link href="/about">About the academy</Link></li>
            <li><Link href="/programmes">Programmes</Link></li>
            <li><Link href="/coaches">Coaches</Link></li>
            <li><Link href="/branches">Branches</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">Discover</h2>
          <ul>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/achievements">Achievements</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/news">News</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">Talk to the academy</h2>
          <ul>
            <li><a href={`tel:${academy.phones[0].replaceAll(' ', '')}`}>{academy.phones[0]}</a></li>
            <li><a href={`tel:${academy.phones[1].replaceAll(' ', '')}`}>{academy.phones[1]}</a></li>
            <li>
              <a href={waLink(0)}>WhatsApp 1</a> · <a href={waLink(1)}>WhatsApp 2</a>
            </li>
            <li><a href={`mailto:${academy.email}`}>{academy.email}</a></li>
            <li><Link href="/privacy">Privacy notice</Link></li>
          </ul>
        </div>
      </div>
      <div className="kw-container footer-bottom">
        <span>© {year} Knight Warriors Chess Academy</span>
        <span>Phase 1 public website · content-led and ready to grow</span>
      </div>
    </footer>
  );
}

export function SiteChrome({ children, currentPath = '' }: { children: React.ReactNode; currentPath?: string }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header currentPath={currentPath} />
      <main id="main-content">
        <PageEntrance>{children}</PageEntrance>
      </main>
      <Footer />
    </>
  );
}
