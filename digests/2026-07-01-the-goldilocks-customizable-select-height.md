---
date: 2026-07-01
url: https://jakearchibald.com/2026/goldilocks-select-height/
tags: [engineering, design]
rating: 3
---

## [The Goldilocks Customizable Select Height](https://jakearchibald.com/2026/goldilocks-select-height/)

**Summary**
Customizable `<select>` lets you fully style the dropdown ("picker"), which is positioned with CSS anchor positioning. Jake Archibald looks at the browser's default picker styles and why they aren't quite right: the picker can run into the edge of the viewport and can end up too small or too large. He works toward a "just right" size — tall enough to be useful, capped so it doesn't take over the screen, with breathing room at the viewport edge — and finds the missing piece is `calc-size()`, which lets you do maths on intrinsic sizes such as `fit-content` and `stretch`. He provides a version with fallbacks for today's browsers and notes that scrolling behaviour is still inconsistent across browsers.

**Key takeaways**
- The picker is placed with anchor positioning; `position-try-fallbacks` and `position-try-order` decide whether it opens above or below.
- `calc-size()` makes it possible to clamp intrinsic sizes, e.g. a minimum of `min(size, 12em)` and a maximum of `min(stretch, 30em)`.
- Add a margin at the block end so the picker never touches the viewport edge.

**Importance** ★★★☆☆ (3/5)
*Useful if you're adopting customizable select; also a good intro to `calc-size()`.*

**Read in full?** Read in full
*The interactive demos and the final copy-paste CSS are in the full post.*

*Found via Frontend Focus #748.*
