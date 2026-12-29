# Motion & Interaction Specification

## Intent

Animations should feel intentionally art-directed and calm—more like a carefully crafted sports/editorial website than a theme demo. Motion should direct attention, explain hierarchy and add a sense of chess movement. It must never be required to understand information.

## Motion language

- Primary easing: `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Micro-interactions: 160–240 ms.
- Card hover: 240–320 ms.
- Section reveal: 550–750 ms.
- Hero entrance: 650–900 ms, with 60–110 ms stagger between related elements.
- Large image reveal: 750–1000 ms.
- Avoid spring overshoot on text and avoid bounce effects.

## Page-load sequence

1. Header appears cleanly with no dramatic movement.
2. Eyebrow and hero heading fade upward by 12–18 px.
3. Supporting paragraph follows after a short delay.
4. CTA buttons appear together or with a very small stagger.
5. Hero photography reveals with a subtle clip/mask or opacity + translate transition.
6. A single curved/knight-path SVG accent may draw once using stroke-dashoffset.

Do not animate the whole logo continuously. A restrained one-time opacity or mask reveal is acceptable.

## Scroll reveals

- Use IntersectionObserver or Motion's in-view utilities.
- Animate only opacity and transform for simple reveals.
- Stagger cards by 50–80 ms; do not animate dozens of elements independently.
- Once an element has entered view, leave it visible; do not repeatedly hide/show as the visitor scrolls back and forth.
- Avoid scroll-jacking and forced horizontal scroll.

## Curved graphic interactions

- Hero wave is static and custom-shaped; it does not need to move.
- Knight path can draw in once when its section enters view.
- Background arcs may have extremely subtle movement (e.g. a few degrees over 16–24 seconds) only if it does not distract or reduce battery life. Static is preferred on mobile.
- Do not use particle fields, random floating chess glyphs or glowing neon trails.

## Hover/focus behaviour

- Buttons lift by 2–3 px and adjust shadow/background.
- Cards lift by 4–7 px; images scale by no more than 1.04–1.06.
- Links shift arrow position by 2–3 px.
- Focus states must be as visible as hover states; do not hide focus outlines.
- Mobile devices should not depend on hover to reveal content.

## Gallery

- Image cards use a gentle zoom and caption gradient on hover/focus.
- Fullscreen viewer (when implemented) should fade in, trap focus, support Escape and arrow navigation, and return focus to the triggering thumbnail.
- Load the next/previous image only when useful; avoid downloading entire large albums immediately.

## Reduced motion

When `prefers-reduced-motion: reduce` is set:

- Disable floating, parallax, path drawing, scale and stagger animations.
- Make reveal elements visible immediately.
- Preserve hover/focus colour and border feedback without movement.
- Keep all information and controls fully available.

## Avoid

- Long intro/loading animations.
- Cursor-follow effects.
- Infinite marquee text.
- Constantly moving backgrounds behind body text.
- Overuse of parallax.
- Animating font size, width, height or layout properties.
- Audio or autoplay video with sound.
