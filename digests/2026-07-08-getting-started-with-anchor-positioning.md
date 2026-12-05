---
date: 2026-07-08
url: https://www.joshwcomeau.com/css/anchor-positioning/
tags: [engineering, design]
rating: 4
---

## [Getting Started with Anchor Positioning](https://www.joshwcomeau.com/css/anchor-positioning/)

**Summary**
Josh W. Comeau's tutorial on the CSS Anchor Positioning API for attaching elements like tooltips and dropdowns to others. It covers naming an anchor (anchor-name), linking a target (position-anchor) and placing it with position-area; using position-try-fallbacks to flip when there's no room — which needs position: fixed, not absolute; and flipping a tooltip's caret with anchored container queries or the better-supported flip-block keyword. A flipped element keeps its new position until it overflows again. It ends with polyfill and feature-query options for older browsers.

**Key takeaways**
- Anchoring needs anchor-name, position-anchor and position-area.
- Fallback positions only work reliably with position: fixed.
- Handle caret direction with flip-block or anchored container queries.

**Importance** ★★★★☆ (4/5)
*The clearest introduction to a feature that replaces JS positioning libraries.*

**Read in full?** Read in full
*Interactive demos make the concepts stick.*

*Found via Frontend Focus #749.*
