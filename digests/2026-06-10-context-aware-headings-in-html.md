---
date: 2026-06-10
url: https://www.matuzo.at/blog/2026/content-aware-headings
tags: [engineering, design]
rating: 3
---

## [Context-Aware Headings in HTML](https://www.matuzo.at/blog/2026/content-aware-headings)

**Summary**
Reusable components with headings are a classic problem: a card's heading should be an `<h2>` in one place and an `<h3>` in another. Teams often let CMS editors pick the level, which is extra work and error-prone. Manuel Matuzović introduces the new experimental `headingoffset` attribute: write headings as `<h1>` and put `headingoffset="1"` on a parent to bump every heading inside by one level; nested offset containers add up. Browsers then expose the correct level to assistive technology (Firefox's accessibility panel shows tag `h1` but level 2). He answers common questions about how it works and its current support.

**Key takeaways**
- `headingoffset` lets components use `<h1>` and get the right level from their context.
- Offsets nest, so a card inside an offset section becomes a level-3 heading.
- It's experimental — check support before relying on it.

**Importance** ★★★☆☆ (3/5)
*A promising fix for a long-standing component accessibility problem.*

**Read in full?** Summary is enough
*The Q&A in the full post covers edge cases.*

*Found via Frontend Focus #745.*
