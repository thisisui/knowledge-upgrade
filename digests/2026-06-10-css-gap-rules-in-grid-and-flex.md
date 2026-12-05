---
date: 2026-06-10
url: https://utilitybend.com/blog/css-is-filling-the-gaps-with-rules-a-way-to-style-gaps-in-grid-and-flex
tags: [engineering, design]
rating: 3
---

## [CSS Is Filling the Gaps with Rules](https://utilitybend.com/blog/css-is-filling-the-gaps-with-rules-a-way-to-style-gaps-in-grid-and-flex)

**Summary**
Drawing lines between grid or flex items has always required hacks — borders on children, pseudo-elements, background tricks or extra markup — which broke in responsive layouts. A new feature, arriving in Chromium and Safari Technology Preview, extends `column-rule` (previously only for multi-column layouts) to grid and flex containers and adds `row-rule` for horizontal gaps. You get the full set of longhands (width, style, colour for each) and a `rule` shorthand for both, plus extra properties for fine control over how lines behave at intersections and edges. The article explains the basics with a playground and then the finer controls.

**Key takeaways**
- `column-rule` and `row-rule` now draw lines in grid and flex gaps without extra markup.
- Use the `rule` shorthand to set both directions at once.
- Still rolling out — check browser support and keep a fallback.

**Importance** ★★★☆☆ (3/5)
*Removes a common layout hack once supported.*

**Read in full?** Read in full
*The advanced controls and demos are in the full post.*

*Found via Frontend Focus #745.*
