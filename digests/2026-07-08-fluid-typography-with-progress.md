---
date: 2026-07-08
url: https://blog.master.dev/fluid-typography-with-progress/
tags: [engineering, design]
rating: 3
---

## [Fluid Typography with progress()](https://blog.master.dev/fluid-typography-with-progress/)

**Summary**
Matthew Morete shows that pre-calculated fluid type can work against users: calculators convert pixel breakpoints to rems, so a larger default font size can actually shrink scaled text. He rebuilds fluid type in CSS with range mapping, using progress() to compare the viewport with pixel breakpoints and return a clamped 0–1 value that interpolates between minimum and maximum sizes. He shows full type scales with custom properties, Sass or plain CSS, and previews @function and calc-mix() as future improvements. progress() lacks Firefox support, so production needs a fallback.

**Key takeaways**
- Pre-calculated clamp() values can override user font-size preferences.
- progress() plus range mapping computes fluid type in CSS.
- Provide a fallback until Firefox supports progress().

**Importance** ★★★☆☆ (3/5)
*Fixes a subtle accessibility problem in common fluid-type setups.*

**Read in full?** Summary is enough
*Read in full for the copy-paste type scale.*

*Found via Frontend Focus #749.*
