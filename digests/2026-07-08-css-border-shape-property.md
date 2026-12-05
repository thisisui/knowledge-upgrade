---
date: 2026-07-08
url: https://css-tricks.com/get-ready-for-the-powerful-css-border-shape-property/
tags: [engineering, design]
rating: 2
---

## [Get Ready for the Powerful CSS border-shape Property](https://css-tricks.com/get-ready-for-the-powerful-css-border-shape-property/)

**Summary**
Temani Afif introduces border-shape, which builds on shape() and corner-shape. Unlike clip-path and mask, which cut away borders and shadows, border-shape reshapes the element so borders, shadows and outlines follow the contour. It takes the same values as clip-path: one shape gives an outlined border, two shapes define outer and inner boundaries for cutouts. Demos include border-only shapes, breakout backgrounds, partial decorations and animations. Support is Chromium-only, border-radius is ignored once it's applied, and content doesn't reflow to the shape.

**Key takeaways**
- border-shape keeps borders and shadows following a custom shape.
- Two shape values create cutouts and breakout effects.
- Chromium-only for now; content doesn't reflow.

**Importance** ★★☆☆☆ (2/5)
*Good to know, but not usable cross-browser yet.*

**Read in full?** Summary is enough
*Come back for the demos when support lands.*

*Found via Frontend Focus #749.*
