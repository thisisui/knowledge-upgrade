---
date: 2026-06-24
url: https://una.im/modern-css-theming/
tags: [engineering, design]
rating: 4
---

## [Modern CSS Theming with light-dark(), contrast-color(), and Style Queries](https://una.im/modern-css-theming/)

**Summary**
Una Kravets builds a dynamic theming system from one brand colour using new CSS features: a registered @property colour, light-dark() to switch values by the computed colour scheme, contrast-color() to pick readable black or white text automatically, and @container style() queries for per-component palettes. Page-wide light/dark mode is handled by light-dark(), while each card's local theme follows its own background. Shadows turn into soft grey in light mode and tinted glowing borders in dark mode via relative colour syntax. An optional @function simplifies the code but limits support to Chrome 139+; the core techniques work across modern browsers.

**Key takeaways**
- light-dark() follows the computed color-scheme, so it can be overridden per section.
- contrast-color() plus style queries gives automatic readable text and tinted palettes.
- Separate page-level (macro) theming from per-component (micro) theming.

**Importance** ★★★★☆ (4/5)
*Practical, modern CSS techniques for theming with less code.*

**Read in full?** Read in full
*The demos and code are the value.*

*Found via Frontend Focus #747.*
