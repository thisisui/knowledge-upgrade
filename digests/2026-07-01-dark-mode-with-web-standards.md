---
date: 2026-07-01
url: https://olliewilliams.xyz/blog/dark-mode/
tags: [engineering, design]
rating: 4
---

## [Dark Mode with Web Standards](https://olliewilliams.xyz/blog/dark-mode/)

**Summary**
A good dark mode should follow the user's system setting by default but let them override it per site — someone might want a dark app UI but light mode for long reading. Ollie Williams recommends setting `<meta name="color-scheme" content="light dark">` (it applies before CSS loads) and switching its value with JavaScript to `light`, `dark` or back to `light dark`, saving the choice in `localStorage`. `color-scheme` affects `light-dark()` values, system colours, scrollbars, default form controls, opted-in iframes and some SVGs. The catch: the `prefers-color-scheme` media query always reflects the OS, not your override, so with a manual toggle you can't rely on it — including in `<picture>` sources.

**Key takeaways**
- Use the `color-scheme` meta tag plus `light-dark()` in CSS; toggle the meta tag's value for a manual override.
- `prefers-color-scheme` ignores your override; avoid it when you offer a toggle (except in iframes and SVG, where `color-scheme` does apply).
- For images that change with the scheme, use `light-dark()` with background images instead of `<picture>` media queries.

**Importance** ★★★★☆ (4/5)
*A clear, standards-based recipe for a robust dark mode toggle.*

**Read in full?** Read in full
*The full post covers images, gradients and a possible future API for overriding `prefers-color-scheme`.*

*Found via Frontend Focus #748.*
