---
date: 2026-06-24
url: https://thatemil.com/blog/clickable-surface-expansion-using-anchor-position/
tags: [engineering, design]
rating: 3
---

## [Improving Card Patterns with Anchor Positioning](https://thatemil.com/blog/clickable-surface-expansion-using-anchor-position/)

**Summary**
Emil Björklund uses CSS anchor positioning to improve clickable cards. Wrapping a whole card in a link causes screen-reader problems and conflicts with extra buttons, so the usual fix is stretching a pseudo-element from the main link over the card — which breaks when ancestors are positioned. Anchoring the overlay to the card avoids that, and anchoring its bottom edge to the actions area leaves secondary buttons outside the click target without magic numbers or calc(). He suggests the same pattern for clickable table rows with action buttons, with a CodePen demo.

**Key takeaways**
- Use a link pseudo-element overlay, not a link wrapping the whole card.
- Anchor positioning makes the overlay ignore positioned ancestors.
- Multiple anchors keep secondary actions outside the clickable area.

**Importance** ★★★☆☆ (3/5)
*A clean fix for a very common UI pattern.*

**Read in full?** Summary is enough
*Check the demo when you implement it.*

*Found via Frontend Focus #747.*
