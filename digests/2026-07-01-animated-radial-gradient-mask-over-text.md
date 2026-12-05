---
date: 2026-07-01
url: https://cassidoo.co/post/radial-mask-text-css/
tags: [engineering, design]
rating: 2
---

## [An Animated Radial Gradient Mask Over Text in CSS](https://cassidoo.co/post/radial-mask-text-css/)

**Summary**
Cassidy Williams recreates a text effect she saw on another blog: concentric rings that mask a big heading, centred on its letter "o". The trick is the CSS `mask` property (alpha masking: opaque parts show, transparent parts hide) combined with a `repeating-radial-gradient` that alternates solid and transparent bands. A CSS variable controls the stripe width, which can then be animated. The fiddly parts were picking a font with a perfectly circular "o" (she used Fredoka) and hand-tuning the gradient's centre coordinates, which must be redone if the font, size or text changes. Browser support isn't universal.

**Key takeaways**
- `mask` works on any element, not just images; any non-transparent colour in the mask means "show".
- `repeating-radial-gradient` with alternating opaque/transparent stops creates ring patterns; drive the width with a custom property to animate it.
- Hard-coded gradient centres are brittle — they break when typography changes.

**Importance** ★★☆☆☆ (2/5)
*A fun, well-explained CSS technique; niche in practice.*

**Read in full?** Summary is enough
*Open the CodePen in the post if you want to experiment.*

*Found via Frontend Focus #748.*
