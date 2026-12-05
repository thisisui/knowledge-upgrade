---
date: 2026-07-29
url: https://nerdy.dev/css-infinity-use-cases
tags: [engineering, design]
rating: 2
---

## [To Infinity and Beyond, in CSS](https://nerdy.dev/css-infinity-use-cases)

**Summary**
Adam Argyle explores practical uses for CSS infinity and -infinity, which must be used inside calc(): perfect circles and pills at any size, maxing out z-index, removing clamp() limits, freezing animations for DevTools inspection, building boolean-style on/off toggles by clamping to 0 or 1, and controlling scroll-triggered effects. Some tricks are hacks with limits — browsers cap z-index, and a box-shadow backdrop trick doesn't work reliably — so test before relying on them.

**Key takeaways**
- calc(infinity * 1px) gives a radius for pills and circles at any size.
- Clamping to 0/1 creates boolean variables that drive many properties.
- Some tricks are fragile — test across browsers.

**Importance** ★★☆☆☆ (2/5)
*Fun, occasionally useful CSS tricks.*

**Read in full?** Summary is enough
*Skim the demos if curious.*

*Found via Frontend Focus #752.*
