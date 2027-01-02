'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useAnimate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  VIEWPORT_ONCE,
} from './motion-tokens';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/**
 * Ultra-thin brand-coloured scroll progress hairline across the top edge.
 * Hidden automatically when the user prefers reduced motion.
 */
export function ScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <m.div
      aria-hidden="true"
      className="kw-scroll-progress"
      style={{ scaleX }}
    />
  );
}

/**
 * LCP-safe internal route entrance wrapper.
 * Initial SSR render is immediately visible (opacity: 1). Only subsequent
 * client-side route transitions animate smoothly.
 */
export function PageEntrance({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (!scope.current || prefersReduced) return;
    animate(
      scope.current,
      { opacity: [0.35, 1], y: [10, 0] },
      { duration: MOTION_DURATION.page, ease: EDITORIAL_EASE }
    );
  }, [pathname, animate, scope, prefersReduced]);

  return (
    <div ref={scope} className="kw-page-entrance">
      {children}
    </div>
  );
}

/**
 * Scroll-triggered editorial reveal (fires once when entering viewport).
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'section' | 'article';
}) {
  const Component = as === 'section' ? m.section : as === 'article' ? m.article : m.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: MOTION_DURATION.reveal, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </Component>
  );
}

/**
 * Staggered card/list container. Triggers children sequentially once in view.
 */
export function StaggerGrid({
  children,
  className = '',
  stagger = MOTION_STAGGER.cards,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </m.div>
  );
}

/**
 * Child item inside StaggerGrid.
 */
export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <m.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: MOTION_DURATION.reveal, ease: EDITORIAL_EASE },
        },
      }}
    >
      {children}
    </m.div>
  );
}

/**
 * Subtle scale/opacity editorial image reveal.
 */
export function ImageReveal({
  children,
  className = '',
  delay = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, scale: 1.035 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: MOTION_DURATION.hero, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </m.div>
  );
}

/**
 * Subtle chess-knight-inspired SVG path drawn once in the hero corner.
 * Purely decorative (aria-hidden), zero layout impact.
 */
export function HeroKnightPath() {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      className="hero-knight-path"
      viewBox="0 0 260 180"
      fill="none"
      aria-hidden="true"
    >
      <m.path
        d="M18 156 L18 52 C18 32 34 18 54 18 L224 18"
        stroke="rgba(169, 216, 244, 0.34)"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: MOTION_DURATION.path, delay: 0.25, ease: EDITORIAL_EASE }}
      />
      <m.circle
        cx="18"
        cy="156"
        r="4.5"
        fill="#EE1B24"
        initial={prefersReduced ? { scale: 1, opacity: 0.9 } : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ duration: 0.3, delay: 0.2, ease: EDITORIAL_EASE }}
      />
      <m.circle
        cx="224"
        cy="18"
        r="5.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        fill="#1C84C5"
        initial={prefersReduced ? { scale: 1, opacity: 0.9 } : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.9 }}
        transition={{ duration: 0.32, delay: 1.05, ease: EDITORIAL_EASE }}
      />
    </svg>
  );
}

/**
 * Restrained one-time count-up for factual numeric academy stats (e.g., 7 locations).
 * Uses MotionValues (zero React re-renders per frame).
 */
export function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const hasAnimatedRef = useRef(false);
  // Start at target so SSR HTML and no-JS visitors always display the factual value.
  const count = useMotionValue(target);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!inView || prefersReduced || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    let controls: { stop: () => void } | undefined;
    let cancelled = false;

    count.set(0);
    import('motion/react').then(({ animate }) => {
      if (cancelled) return;
      controls = animate(count, target, {
        duration: MOTION_DURATION.count,
        ease: EDITORIAL_EASE,
      });
    });

    return () => {
      cancelled = true;
      controls?.stop();
    };
  }, [inView, prefersReduced, count, target]);

  return (
    <m.span ref={ref}>
      {prefersReduced ? `${target}${suffix}` : rounded}
    </m.span>
  );
}
