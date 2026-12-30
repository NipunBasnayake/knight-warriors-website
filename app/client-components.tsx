'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ImageAsset } from './content';
import { navItems } from './content';

export type GalleryItem = {
  title: string;
  slug: string;
  category: string;
  image: ImageAsset;
};

export function Header({ currentPath = '' }: { currentPath?: string }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (wasOpenRef.current && !open) {
      toggleRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    mq.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="kw-container nav-shell">
        <Link className="brand" href="/" aria-label="Knight Warriors Chess Academy home">
          <Image src="/images/knight-warriors-logo-sm.webp" alt="" width={55} height={55} priority />
          <span className="brand-copy">
            <strong>KNIGHT WARRIORS</strong>
            <span>CHESS ACADEMY</span>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} aria-current={currentPath === href ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <span className="language" aria-label="Teaching languages: Sinhala and English">
            <span lang="si">සිං</span> / EN
          </span>
          <Link
            href="/contact"
            className="kw-button kw-button-primary"
            aria-current={currentPath === '/contact' ? 'page' : undefined}
          >
            Enquire now <span aria-hidden="true">↗</span>
          </Link>
          <button
            ref={toggleRef}
            className="mobile-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? '×' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={currentPath === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="kw-button kw-button-primary"
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            Enquire now <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      )}
    </header>
  );
}

function buildCaption(title: string, asset: ImageAsset) {
  const parts = [title];
  if (asset.isPlaceholder && asset.placeholderLabel) parts.push(asset.placeholderLabel);
  if (asset.creator) parts.push(asset.creator);
  if (asset.licenseName) parts.push(asset.licenseName);
  return parts.join(' · ');
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastIndexRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (isOpen) {
      lastIndexRef.current = activeIndex;
      closeRef.current?.focus();
    } else if (lastIndexRef.current !== null) {
      triggerRefs.current[lastIndexRef.current]?.focus();
      lastIndexRef.current = null;
    }
  }, [isOpen, activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
      } else if (event.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, items.length]);

  return (
    <>
      <div className="album-grid">
        {items.map((item, index) => (
          <div className="album-tile" key={item.slug}>
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              className="album-card"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${item.title} image viewer`}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(max-width: 440px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {item.image.isPlaceholder && (
                <span className="stock-label">{item.image.placeholderLabel}</span>
              )}
              <span className="gallery-overlay">
                <strong>{item.title}</strong>
                <span>Open lightbox ↗</span>
              </span>
            </button>
            <Link className="album-detail-link" href={`/gallery/${item.slug}`}>
              Album page <span aria-hidden="true">↗</span>
            </Link>
          </div>
        ))}
      </div>

      {activeItem && (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            ref={modalRef}
            className="gallery-modal-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="gallery-modal-close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image viewer"
            >
              ×
            </button>
            <Image
              src={activeItem.image.src}
              alt={activeItem.image.alt}
              width={activeItem.image.width}
              height={activeItem.image.height}
              sizes="90vw"
              className="gallery-modal-image"
            />
            <div className="gallery-modal-bar">
              <p className="gallery-modal-caption">{buildCaption(activeItem.title, activeItem.image)}</p>
              <div className="gallery-modal-controls">
                <button
                  type="button"
                  className="gallery-nav-btn"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length))
                  }
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="gallery-nav-btn"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length))
                  }
                  aria-label="Next image"
                >
                  →
                </button>
                <Link
                  href={`/gallery/${activeItem.slug}`}
                  className="kw-button kw-button-light gallery-modal-link"
                  onClick={() => setActiveIndex(null)}
                >
                  View album <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
