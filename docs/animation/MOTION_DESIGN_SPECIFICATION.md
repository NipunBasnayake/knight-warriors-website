# Motion Design Specification — Knight Warriors Chess Academy

**Date:** 31 December 2026  
**Library:** Motion for React (`motion@15.0.4`, imported via `motion/react`)  
**Concept:** *"The Knight's Path — Strategic Editorial Motion"*

## 1. Creative Principles

Motion should feel like an experienced international chess academy: **measured, deliberate, sharp, and confident** — never loud, flashy, or game-like. Every movement communicates hierarchy, spatial orientation, or tactile feedback.

- **Palette untouched:** Navy `#193662`, Blue `#1C84C5` (text `#156A9F`), Red `#EE1B24` (text `#C8121A`), Steel `#9CA0A4`, White `#FFFFFF`.
- **Signature easing:** `[0.2, 0.7, 0.2, 1]` (matching existing CSS `--kw-ease-editorial`).
- **Springs:** Crisp, damped springs (no bouncy overshoot on text or cards).
- **Performance rule:** Animate GPU-composited `transform`, `opacity`, and SVG `pathLength` only — never layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- **Accessibility rule:** `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)` ensures calm, instant visibility with zero vestibular discomfort.

## 2. Motion Token Scale

| Token | Duration / Spec | Usage |
|---|---|---|
| `micro` | `140–180ms` | Button tap/press feedback, arrow nudge, focus ring |
| `hover` | `180–240ms` | Card elevation, thumbnail zoom, branch dot pulse |
| `modal` | `220–280ms` | Mobile drawer open/close, gallery lightbox fade/slide |
| `page` | `320ms` | Internal page entrance (`y: 10 → 0`, `opacity: 0 → 1`) |
| `reveal` | `480–540ms` | Scroll-triggered sections & cards (`once: true`, `amount: 0.12`) |
| `hero` | `520–680ms` | First-load hero choreography (short stagger, zero blocking) |
| `stagger` | `60–75ms` | Sibling cards & mobile nav items |
| `SNAPPY_SPRING` | `stiffness: 420, damping: 32, mass: 0.8` | Sliding active nav underline (`layoutId`), micro-interactions |
| `SOFT_SPRING` | `stiffness: 260, damping: 28, mass: 0.9` | Lightbox modal entrance, hero stamp accent |

## 3. Experience Choreography

### Homepage Hero (Immediate, Zero Preloader)
- Subtle **HeroKnightPath** SVG L-shaped knight-move trajectory (`pathLength: 0 → 1`, `900ms`, low-contrast `#1C84C5` line + `#EE1B24` origin dot + white destination ring).
- Hero eyebrow, `<h1>`, supporting paragraph, CTAs, and facts note enter smoothly via staggered editorial fade-up (`60–80ms` step).
- Hero photography renders visible rapidly (LCP-safe: crisp subtle scale/translate settle, **no delayed `opacity: 0` trap**).
- `2015 Established` stamp settles gently with a soft spring rotation.

### Header, Navigation & Page Entrances
- Sliding `layoutId="active-nav-indicator"` red bottom bar gliding smoothly between active desktop links.
- Smooth `AnimatePresence` mobile navigation drawer with staggered item entrance (`40ms`) and crisp close exit, preserving `Escape`, outside-click, resize close, and focus restoration.
- Ultra-thin `2.5px` top reading progress indicator (`useScroll` + `useSpring`) reflecting scroll depth in Navy→Blue→Red brand accent.
- Subtle `PageEntrance` wrapper inside `<main>` (pathname-keyed) so internal `<Link>` transitions glide smoothly without delaying clicks, breaking back/forward, or remounting `<Header>`.

### Scroll Reveals & Chess-Inspired Sections
- **About:** Image scale-settle reveal + staggered copy entrance.
- **Academy Facts:** Crisp factual count-up (`7` supplied locations: `0 → 7`, `once: true`) — static year `2015` remains crisp without gimmicky year-counting.
- **Programmes / Coaches / Events / Branches:** `StaggerGrid` + `StaggerItem` upward card entrances (`60ms` stagger).
- **Achievement Band:** Subtle directional reveal on dark navy band + staggered photo trio.
- **Gallery & Lightbox:** Smooth thumbnail zoom, `AnimatePresence` backdrop fade + modal scale/fade, directional `←` / `→` crossfade slide between albums, full keyboard trap & focus return.
- **CTA & Footer:** Clean calm upward reveal.

## 4. Intentionally Excluded Patterns
- No full-screen preloaders or intro delays.
- No scroll-jacking, heavy parallax, or custom cursor.
- No endless marquees, glowing neon effects, or random floating chess pieces.
- No animating every paragraph individually.
- No modification to the official Knight Warriors logo mark.
