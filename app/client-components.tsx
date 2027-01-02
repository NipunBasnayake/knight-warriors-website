'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname as useNextPathname } from 'next/navigation';
import { AnimatePresence, m } from 'motion/react';
import type { ImageAsset } from './content';
import { navItems } from './content';
import { localizedPath, type AppLocale } from './i18n/routing';
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  SNAPPY_SPRING,
  SOFT_SPRING,
} from './motion-tokens';

export type NavLabels = {
  about: string;
  programmes: string;
  coaches: string;
  branches: string;
  events: string;
  gallery: string;
  enquireNow: string;
  primaryLabel: string;
  mobileLabel: string;
  homeAria: string;
  openMenu: string;
  closeMenu: string;
  languageSwitcherLabel: string;
  brandLine1: string;
  brandLine2: string;
};

export type GalleryLabels = {
  openLightbox: string;
  openViewerAria: string;
  albumPage: string;
  closeViewer: string;
  previousImage: string;
  nextImage: string;
  viewAlbum: string;
};

export type GalleryItem = {
  title: string;
  slug: string;
  category: string;
  alt: string;
  placeholderLabel?: string;
  image: ImageAsset;
};

function stripLocalePrefix(pathname: string): string {
  if (pathname === '/si') return '';
  if (pathname.startsWith('/si/')) return pathname.slice(4);
  if (pathname === '/en') return '';
  if (pathname.startsWith('/en/')) return pathname.slice(4);
  return pathname.replace(/^\/+/, '');
}

export function LanguageSwitcher({
  locale,
  label,
  className = '',
  onSwitch,
}: {
  locale: AppLocale;
  label: string;
  className?: string;
  onSwitch?: () => void;
}) {
  const rawPathname = useNextPathname() || '/';
  const routePath = stripLocalePrefix(rawPathname);
  const enHref = localizedPath('en', routePath);
  const siHref = localizedPath('si', routePath);

  return (
    <div className={`lang-switcher ${className}`.trim()} role="group" aria-label={label}>
      <a
        href={enHref}
        hrefLang="en-LK"
        lang="en"
        className={`lang-option ${locale === 'en' ? 'is-active' : ''}`}
        aria-current={locale === 'en' ? 'true' : undefined}
        onClick={onSwitch}
      >
        EN
      </a>
      <span className="lang-divider" aria-hidden="true">|</span>
      <a
        href={siHref}
        hrefLang="si-LK"
        lang="si"
        className={`lang-option ${locale === 'si' ? 'is-active' : ''}`}
        aria-current={locale === 'si' ? 'true' : undefined}
        onClick={onSwitch}
      >
        සිංහල
      </a>
    </div>
  );
}

const navKeyMap: Record<string, keyof Pick<NavLabels, 'about' | 'programmes' | 'coaches' | 'branches' | 'events' | 'gallery'>> = {
  '/about': 'about',
  '/programmes': 'programmes',
  '/coaches': 'coaches',
  '/branches': 'branches',
  '/events': 'events',
  '/gallery': 'gallery',
};

export function Header({
  locale,
  currentPath = '',
  labels,
}: {
  locale: AppLocale;
  currentPath?: string;
  labels: NavLabels;
}) {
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
    const mq = window.matchMedia('(min-width: 1081px)');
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
        <Link className="brand" href={localizedPath(locale, '')} aria-label={labels.homeAria}>
          <Image src="/images/knight-warriors-logo-sm.webp" alt="" width={55} height={55} preload />
          <span className="brand-copy">
            <strong>{labels.brandLine1}</strong>
            <span>{labels.brandLine2}</span>
          </span>
        </Link>
        <nav className="nav-links" aria-label={labels.primaryLabel}>
          {navItems.map(([, href]) => {
            const isActive = currentPath === href;
            const key = navKeyMap[href];
            return (
              <Link
                key={href}
                href={localizedPath(locale, href)}
                aria-current={isActive ? 'page' : undefined}
              >
                {labels[key]}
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
          <LanguageSwitcher locale={locale} label={labels.languageSwitcherLabel} className="desktop-lang" />
          <Link
            href={localizedPath(locale, 'contact')}
            className="kw-button kw-button-primary"
            aria-current={currentPath === '/contact' ? 'page' : undefined}
          >
            {labels.enquireNow} <span aria-hidden="true">↗</span>
          </Link>
          <m.button
            ref={toggleRef}
            className="mobile-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? labels.closeMenu : labels.openMenu}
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
            aria-label={labels.mobileLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: MOTION_DURATION.modal, ease: EDITORIAL_EASE }}
          >
            <div className="mobile-lang-row">
              <LanguageSwitcher
                locale={locale}
                label={labels.languageSwitcherLabel}
                onSwitch={() => setOpen(false)}
              />
            </div>
            {navItems.map(([, href], index) => {
              const key = navKeyMap[href];
              return (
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
                    href={localizedPath(locale, href)}
                    aria-current={currentPath === href ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {labels[key]}
                  </Link>
                </m.div>
              );
            })}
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
                href={localizedPath(locale, 'contact')}
                className="kw-button kw-button-primary"
                aria-current={currentPath === '/contact' ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {labels.enquireNow} <span aria-hidden="true">↗</span>
              </Link>
            </m.div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function buildCaption(item: GalleryItem) {
  const parts = [item.title];
  if (item.image.isPlaceholder && item.placeholderLabel) parts.push(item.placeholderLabel);
  if (item.image.creator) parts.push(item.image.creator);
  if (item.image.licenseName) parts.push(item.image.licenseName);
  return parts.join(' · ');
}

export function GalleryGrid({
  locale,
  items,
  labels,
}: {
  locale: AppLocale;
  items: GalleryItem[];
  labels: GalleryLabels;
}) {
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
              aria-label={labels.openViewerAria.replace('{title}', item.title)}
            >
              <Image
                src={item.image.src}
                alt={item.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(max-width: 440px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {item.image.isPlaceholder && item.placeholderLabel && (
                <span className="stock-label">{item.placeholderLabel}</span>
              )}
              <span className="gallery-overlay">
                <strong>{item.title}</strong>
                <span>{labels.openLightbox}</span>
              </span>
            </m.button>
            <Link className="album-detail-link" href={localizedPath(locale, `gallery/${item.slug}`)}>
              {labels.albumPage} <span aria-hidden="true">↗</span>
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
                aria-label={labels.closeViewer}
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
                      alt={activeItem.alt}
                      width={activeItem.image.width}
                      height={activeItem.image.height}
                      sizes="90vw"
                      className="gallery-modal-image"
                    />
                  </m.div>
                </AnimatePresence>
              </div>
              <div className="gallery-modal-bar">
                <p className="gallery-modal-caption">{buildCaption(activeItem)}</p>
                <div className="gallery-modal-controls">
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    onClick={goPrev}
                    aria-label={labels.previousImage}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="gallery-nav-btn"
                    onClick={goNext}
                    aria-label={labels.nextImage}
                  >
                    →
                  </button>
                  <Link
                    href={localizedPath(locale, `gallery/${activeItem.slug}`)}
                    className="kw-button kw-button-light gallery-modal-link"
                    onClick={() => setActiveIndex(null)}
                  >
                    {labels.viewAlbum} <span aria-hidden="true">↗</span>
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
