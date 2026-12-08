<!--
Animation ownership: GSAP + ScrollTrigger owns anything tied to scroll position (pins, scrubs, parallax and batch reveals). motion/react owns mount/unmount, hover/tap, layout, drawers, tabs and accordions. Anime.js v4 owns SVG stroke drawing. Never animate the same property of the same element with two libraries.
-->

# Motion system

- **GSAP + ScrollTrigger:** scroll-position effects only; keep timelines inside `useGSAP` with a scoped root.
- **motion/react:** component state, route UI, tabs, drawers, accordions and layout changes.
- **Anime.js:** SVG stroke drawing only.
- Keep transforms and opacity as the default animated properties. Every movement must settle to its final state when reduced motion is requested.
