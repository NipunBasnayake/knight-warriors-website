'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, m } from 'motion/react';
import type { ImageAsset } from './content';
import { navItems } from './content';
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  SNAPPY_SPRING,
  SOFT_SPRING,
} from './motion-tokens';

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
          <Image src="/images/knight-warriors-logo-sm.webp" alt="" width={55} height={55} preload />
          <span className="brand-copy">
            <strong>KNIGHT WARRIORS</strong>
            <span>CHESS ACADEMY</span>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(([label, href]) => {
            const isActive = currentPath === href;
            return (
              <Link key={href} href={href} aria-current={isActive ? 'page' : undefined}>
                {label}
                {isActive && (
                  <m.span
                    layoutId="active-nav-indicator"
                    className="nav-active-bar"
                    transition={SNAPPY_SPRING}
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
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
          <m.button
            ref={toggleRef}
            className="mobile-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen((value) => !value)}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: MOTION_DURATION.micro }}
          >
            {open ? '×' : '☰'}
          </m.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <m.nav
            key="mobile-navigation"
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: MOTION_DURATION.modal, ease: EDITORIAL_EASE }}
          >
            {navItems.map(([label, href], index) => (
              <m.div
                key={href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: MOTION_DURATION.card,
                  delay: index * MOTION_STAGGER.nav,
                  ease: EDITORIAL_EASE,
                }}
              >
                <Link
                  href={href}
                  aria-current={currentPath === href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </m.div>
            ))}
            <m.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.card,
                delay: navItems.length * MOTION_STAGGER.nav,
                ease: EDITORIAL_EASE,
              }}
            >
              <Link
                href="/contact"
                className="kw-button kw-button-primary"
                aria-current={currentPath === '/contact' ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                Enquire now <span aria-hidden="true">↗</span>
              </Link>
            </m.div>
          </m.nav>
        )}
      </AnimatePresence>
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
  const [direction, setDirection] = useState<1 | -1>(1);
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
        setDirection(1);
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === 'ArrowLeft') {
        setDirection(-1);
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

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  };

  return (
    <>
      <div className="album-grid">
        {items.map((item, index) => (
          <m.div
            className="album-tile"
            key={item.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: Math.min(index, 5) * MOTION_STAGGER.cards,
              ease: EDITORIAL_EASE,
            }}
          >
            <m.button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              className="album-card"
              onClick={() => {
                setDirection(1);
                setActiveIndex(index);
              }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: MOTION_DURATION.micro }}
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
            </m.button>
            <Link className="album-detail-link" href={`/gallery/${item.slug}`}>
              Album page <span aria-hidden="true">↗</span>
            </Link>
          </m.div>
        ))}
      </div>

      <AnimatePresence>
        {activeItem && (
          <m.div
            key="gallery-modal-backdrop"
            className="gallery-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveIndex(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.modal, ease: EDITORIAL_EASE }}
          >
            <m.div
              ref={modalRef}
              className="gallery-modal-inner"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={SOFT_SPRING}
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
              <div className="gallery-modal-stage">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <m.div
                    key={activeItem.slug}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -28 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  >
                    <Image
                      src={activeItem.image.src}
                      alt={activeItem.image.alt}
                      width={activeItem.image.width}
                      height={activeItem.image.height}
                      sizes="90vw"
                      className="gallery-modal-image"
                    />
                  </m.div>
                </AnimatePresence>
              </div>
              <div className="gallery-modal-bar">
                <p className="gallery-modal-caption">{buildCaption(activeItem.title, activeItem.image)}</p>
                <div className="gallery-modal-controls">
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    onClick={goPrev}
                    aria-label="Previous image"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    onClick={goNext}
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
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
