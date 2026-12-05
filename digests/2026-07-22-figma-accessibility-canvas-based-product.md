---
date: 2026-07-22
url: https://www.figma.com/blog/building-accessibility-into-a-canvas-based-product/
tags: [engineering, design]
rating: 4
---

## [Building Accessibility into a Canvas-Based Product](https://www.figma.com/blog/building-accessibility-into-a-canvas-based-product/)

**Summary**
Figma renders its canvas outside the HTML DOM for performance, which removes the browser's built-in accessibility. To restore it, the team built a 'Mirror DOM': invisible elements reflecting the parts of a design relevant to assistive technology, kept in sync as edits happen, backed by an internal accessibility tree that updates incrementally. Mirror elements are positioned with CSS so spatial layout stays meaningful to tools like screen magnifiers. Canvas selection and keyboard focus are synced both ways, and ARIA live regions announce changes, merging repeated events into one message.

**Key takeaways**
- Canvas apps must rebuild accessibility structure themselves.
- Position accessible mirror elements spatially instead of visually hiding them.
- Sync selection with focus and batch live-region announcements.

**Importance** ★★★★☆ (4/5)
*Rare, detailed insight into accessibility for canvas-heavy apps.*

**Read in full?** Read in full
*Valuable if you build canvas, game or graphics UIs.*

*Found via Frontend Focus #751.*
