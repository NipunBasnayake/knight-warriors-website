/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { ImageAsset } from './content';
import { academy, navItems, waLink } from './content';

export function Header({ currentPath = '' }: { currentPath?: string }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!open) toggleRef.current?.focus(); }, [open]);
  return (
    <header className="site-header">
      <div className="kw-container nav-shell">
        <a className="brand" href="/" aria-label="Knight Warriors Chess Academy home">
          <Image src="/images/knight-warriors-logo.webp" alt="" width={55} height={55} priority />
          <span className="brand-copy"><strong>KNIGHT WARRIORS</strong><span>CHESS ACADEMY</span></span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} aria-current={currentPath === href ? 'page' : undefined}>{label}</a>)}
        </nav>
        <div className="nav-actions"><span className="language">සිං / EN</span><a href="/contact" className="kw-button kw-button-primary">Enquire now <span aria-hidden="true">↗</span></a><button ref={toggleRef} className="mobile-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen((value) => !value)}>{open ? '×' : '☰'}</button></div>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a href="/contact" className="kw-button kw-button-primary" onClick={() => setOpen(false)}>Enquire now <span aria-hidden="true">↗</span></a></nav>}
    </header>
  );
}

export function StockImage({ asset, className = '', priority = false }: { asset: ImageAsset; className?: string; priority?: boolean }) {
  return <><Image className={className} src={asset.src} alt={asset.alt} width={1600} height={1000} priority={priority} sizes="(max-width: 760px) 100vw, 60vw" />{asset.isPlaceholder && <span className="stock-label">{asset.placeholderLabel}</span>}</>;
}

export function GalleryViewer({ asset, title }: { asset: ImageAsset; title: string }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open) closeRef.current?.focus(); }, [open]);
  useEffect(() => { const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, []);
  return <>
    <button type="button" className="album-card" onClick={() => setOpen(true)} aria-label={`Open ${title} image`}>
      <StockImage asset={asset} />
      <span className="gallery-overlay"><strong>{title}</strong><span>View album preview ↗</span></span>
    </button>
    {open && <div className="gallery-modal" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(false)}>
      <div className="gallery-modal-inner" onClick={(event) => event.stopPropagation()}><button ref={closeRef} type="button" className="gallery-modal-close" onClick={() => setOpen(false)} aria-label="Close image viewer">×</button><img src={asset.src} alt={asset.alt} /><p className="gallery-modal-caption">{title} · {asset.placeholderLabel}. {asset.creator} · {asset.licenseName}</p></div>
    </div>}
  </>;
}

export function Footer() {
  return <footer><div className="kw-container footer-grid">
     <div><div className="footer-brand"><Image src="/images/knight-warriors-logo.webp" alt="" width={62} height={62} /><span><strong>KNIGHT WARRIORS</strong><small>CHESS ACADEMY</small></span></div><p className="footer-about">{academy.tagline} Physical and online chess coaching from Nattandiya across Puttalam District.</p></div>
    <div><h4>Explore</h4><ul><li><a href="/about">About the academy</a></li><li><a href="/programmes">Programmes</a></li><li><a href="/coaches">Coaches</a></li><li><a href="/branches">Branches</a></li></ul></div>
    <div><h4>Discover</h4><ul><li><a href="/events">Events</a></li><li><a href="/achievements">Achievements</a></li><li><a href="/gallery">Gallery</a></li><li><a href="/news">News</a></li></ul></div>
    <div><h4>Talk to the academy</h4><ul><li><a href={`tel:${academy.phones[0].replaceAll(' ', '')}`}>{academy.phones[0]}</a></li><li><a href={waLink(1)}>WhatsApp us</a></li><li><a href={`mailto:${academy.email}`}>{academy.email}</a></li><li><a href="/privacy">Privacy notice</a></li></ul></div>
  </div><div className="kw-container footer-bottom"><span>© {new Date().getFullYear()} Knight Warriors Chess Academy</span><span>Phase 1 public website · content-led and ready to grow</span></div></footer>;
}

export function SiteChrome({ children, currentPath = '' }: { children: React.ReactNode; currentPath?: string }) { return <><Header currentPath={currentPath} />{children}<Footer /></>; }
