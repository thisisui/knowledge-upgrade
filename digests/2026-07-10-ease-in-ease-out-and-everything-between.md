---
date: 2026-07-10
url: https://www.carmenansio.com/articles/css-easing-explained/
tags: [design, engineering]
rating: 3
---

## [Ease In, Ease Out, and Everything Between](https://www.carmenansio.com/articles/css-easing-explained/)

**Summary**
Carmen Ansio explains CSS easing through the pen tool: cubic-bezier() gives you the same two handles you drag in Figma, except they bend time instead of a shape (Pierre Bézier invented them at Renault for car bodies). Easing is where animation frames bunch up, like an animator's timing chart. The keyword names point at the slow end — ease-in starts slow, ease-out ends slow, ease-in-out both — and the difference is obvious on a real component like an arriving notification. Keywords are just preset handle positions, values can go beyond the box for overshoot, and reduced-motion preferences set the boundary.

**Key takeaways**
- cubic-bezier() handles work like pen-tool handles, but bend time.
- Elements entering usually want ease-out; pick easing by where motion should be slow.
- Respect prefers-reduced-motion when using expressive curves.

**Importance** ★★★☆☆ (3/5)
*An intuitive mental model for writing better motion.*

**Read in full?** Read in full
*The interactive playgrounds are the best part.*

*Found via Sidebar.io.*
