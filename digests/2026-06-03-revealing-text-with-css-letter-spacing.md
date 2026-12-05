---
date: 2026-06-03
url: https://css-tricks.com/revealing-text-with-css-letter-spacing/
tags: [engineering, design]
rating: 2
---

## [Revealing Text With CSS letter-spacing](https://css-tricks.com/revealing-text-with-css-letter-spacing/)

**Summary**
CSS can't target individual characters (there is no `::nth-letter()`), but Preethi shows that `letter-spacing` can fake some per-letter effects. Negative values shrink each glyph's box so letters overlap; `-1ch` with a transparent colour collapses a word to a single point. Transitioning to `0` spacing and a visible colour — for example when a checkbox becomes `:checked` — makes the letters fan out into place. Combining this with `text-align` (left, centre, right) changes where the letters expand from, giving several reveal styles with no JavaScript.

**Key takeaways**
- `letter-spacing` is animatable and accepts negative values, which collapse letters onto each other.
- Animate from `-1ch` + transparent to `0` + visible colour for a pure-CSS text reveal.
- Text alignment sets the origin point of the reveal.

**Importance** ★★☆☆☆ (2/5)
*A neat CSS trick; niche use.*

**Read in full?** Summary is enough
*See the demos in the article if you want to adapt it.*

*Found via Frontend Focus #744.*
