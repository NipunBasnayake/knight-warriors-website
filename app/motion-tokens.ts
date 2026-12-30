/**
 * Knight Warriors Chess Academy — Shared Motion Design Tokens
 * Pure TypeScript constants safe for both Server and Client Components.
 */

export const EDITORIAL_EASE = [0.2, 0.7, 0.2, 1] as const;

export const MOTION_DURATION = {
  micro: 0.16,
  button: 0.18,
  card: 0.24,
  modal: 0.26,
  page: 0.34,
  reveal: 0.5,
  hero: 0.62,
  path: 0.95,
  count: 0.7,
} as const;

export const MOTION_STAGGER = {
  nav: 0.04,
  hero: 0.07,
  cards: 0.06,
} as const;

export const SNAPPY_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export const SOFT_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;
