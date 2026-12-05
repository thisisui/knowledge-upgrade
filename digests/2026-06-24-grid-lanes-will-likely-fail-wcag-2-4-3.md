---
date: 2026-06-24
url: https://matuzo.at/blog/2026/grid-lanes-accessibility
tags: [engineering, design]
rating: 3
---

## [Your Grid Lanes Will Likely Fail WCAG 2.4.3](https://matuzo.at/blog/2026/grid-lanes-accessibility)

**Summary**
Manuel Matuzović looks at CSS Grid Lanes, the new masonry-style layout. Its automatic placement can make tab and reading order diverge from what sighted users see, failing WCAG 2.4.3 (Focus Order) — even WebKit's own demos would fail with focusable content. Raising flow-tolerance helps only partially and can unbalance columns. The proposed reading-flow and reading-order properties are the real fix, but support doesn't line up yet: Safari ships Grid Lanes without reading-flow, Chromium has reading-flow but not for Grid Lanes. He offers a CSS-only workaround that switches to a regular grid while focus is inside.

**Key takeaways**
- Masonry-style placement can break focus order for keyboard users.
- flow-tolerance is a partial mitigation with layout trade-offs.
- Test with keyboard and screen reader; fall back to a regular grid if needed.

**Importance** ★★★☆☆ (3/5)
*A timely warning before adopting Grid Lanes.*

**Read in full?** Summary is enough
*Read in full for the workaround code.*

*Found via Frontend Focus #747.*
