---
date: 2026-06-05
url: https://www.craigabbott.co.uk/blog/2026/our-css-isnt-opinionated-enough/
tags: [engineering, design]
rating: 3
---

## [Our CSS Isn't Opinionated Enough](https://www.craigabbott.co.uk/blog/2026/our-css-isnt-opinionated-enough/)

**Summary**
"Always style classes" is standard CSS advice: IDs are too specific and element selectors too broad. Craig Abbott argues it has trained developers to build things that look right but carry no meaning. A class is like paint — it applies to anything, so `<button class="btn">`, `<div class="btn">` and `<span class="btn">` look identical, while only one is actually a button. If instead styles hook onto semantics — the element itself, roles and ARIA states like `[aria-expanded]` or `[aria-current]` — you can't get the visuals without the accessible markup. He acknowledges others (Patrick H. Lauke, Adrian Roselli) have made the same case, and doesn't suggest removing all classes, just revisiting "classes only".

**Key takeaways**
- Classes don't enforce semantics; a styled `div` can masquerade as a button.
- Anchor styles to elements and ARIA states so missing accessibility is visually obvious.
- Treat "best practice" as an opinion and re-check it against current goals.

**Importance** ★★★☆☆ (3/5)
*A useful nudge toward CSS that enforces accessible markup.*

**Read in full?** Summary is enough
*The full post includes more selector examples.*

*Found via Sidebar.io.*
