---
date: 2026-06-30
url: https://csswizardry.com/2026/04/what-is-css-containment-and-how-can-i-use-it/
tags: [engineering, design]
rating: 4
---

## [What Is CSS Containment and How Can I Use It?](https://csswizardry.com/2026/04/what-is-css-containment-and-how-can-i-use-it/)

**Summary**
When something changes on a page, the browser often can't be sure the change is local, so it recalculates styles, layout and painting for more of the page than necessary. CSS containment (the `contain` property) lets you promise the browser that an element is independent — its layout, paint, size or style won't affect the rest of the page — so it can skip work. Harry Roberts explains each containment type, the `content` and `strict` shorthands, and `content-visibility` with `contain-intrinsic-size`, which lets the browser skip rendering off-screen sections entirely. He includes a real case (OpenTable's mobile drawer) and the gotchas: zero-sized boxes, unexpected clipping, extra stacking contexts and interaction with container queries.

**Key takeaways**
- Good candidates: self-contained cards and tiles, repeated previews, independent page sections, third-party widgets, long lists with many off-screen items.
- Use `contain: strict` or size containment only with explicitly sized elements; avoid paint containment on things meant to overflow (tooltips, dropdowns).
- Skip containment on page-level wrappers, small inline elements, or anything designed to extend beyond its bounds.

**Importance** ★★★★☆ (4/5)
*A thorough guide to an underused performance feature that fits naturally into design-system components.*

**Read in full?** Read in full
*The full post has the per-value explanations, the real-world example and the full list of caveats.*

*Found via Smashing Newsletter #565.*
