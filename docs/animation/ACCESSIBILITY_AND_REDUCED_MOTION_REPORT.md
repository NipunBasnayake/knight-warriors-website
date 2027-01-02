# Accessibility & Reduced-Motion Report — Phase 5

**Date:** 31 December 2026

## 1. Reduced-Motion Architecture

1. **Motion library level (`app/motion.tsx`):** `<MotionConfig reducedMotion="user">` wraps the entire app inside `MotionProvider`.
2. **Component level:**
   - `ScrollProgress` returns `null` when `useReducedMotion()` is `true`.
   - `PageEntrance` skips imperative entrance animation when `useReducedMotion()` is `true`.
   - `HeroKnightPath` renders its static completed trajectory immediately when reduced motion is preferred.
   - `CountUp` displays `7` immediately with zero animation when reduced motion is preferred.
3. **CSS level (`styles/theme.css`):** `@media (prefers-reduced-motion: reduce)` disables smooth scrolling, clamps all animation/transition durations to `0.01ms` / iteration `1`, and resets hover/active `transform` rules on buttons, arrows, program accent lines, branch dots/arrows, cards, and images.

## 2. Keyboard, Focus & Screen-Reader Checks

- **Header:** Active nav sliding bar is `aria-hidden="true"`; `aria-current="page"` remains on active desktop and mobile links. Mobile menu opens/closes smoothly with `Escape`, outside click, resize `>=961px`, and restores focus to `.mobile-toggle`. Zero initial focus theft on page load.
- **Gallery Lightbox:** `role="dialog" aria-modal="true"`, `Tab`/`Shift+Tab` focus trap, `ArrowLeft`/`ArrowRight` directional slide, `Escape` close with focus returned to the gallery card button, body scroll locked while open.
- **Decorative SVG & Progress Bar:** Both `.hero-knight-path` and `.kw-scroll-progress` carry `aria-hidden="true"`.
- **No-JS / SSR Safety:** `PageEntrance` keeps SSR HTML at `opacity: 1`; `CountUp` renders `7` in SSR HTML.
- **Manual Testing Caveat:** Emulating `prefers-reduced-motion: reduce` via `page.emulateMedia()` is unsupported by the sandbox browser tool; reduced-motion rules were verified via static code & CSS audit rather than emulated runtime capture. Screen-reader narration (NVDA/VoiceOver) remains recommended pre-launch.
