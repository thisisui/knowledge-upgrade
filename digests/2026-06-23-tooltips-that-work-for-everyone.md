---
date: 2026-06-23
url: https://elevenways.be/en/articles/tooltips-that-work-for-everyone
tags: [design, engineering]
rating: 3
---

## [Tooltips That Work for Everyone](https://elevenways.be/en/articles/tooltips-that-work-for-everyone)

**Summary**
Eleven Ways tested tooltip patterns across screen readers in real-world scenarios to find one that truly works. A tooltip, by their definition, is a non-blocking overlay with supplementary information about a control, shown on hover or focus — often with rich content or links in practice. The `aria-describedby` pattern is the best start for simple controls, but they found problems: NVDA and JAWS ignore tooltips inside text blocks in browse mode, Narrator fails on links, and tooltips containing links are functionally inaccessible to keyboard users. Their recommendation: ask whether you need a tooltip at all; use standard tooltips for simple UI, (non-)modal dialogs for rich content, and accessible footnotes for definitions in text.

**Key takeaways**
- Use `aria-describedby` tooltips only for short, plain text on simple controls.
- Don't put links or interactive content in tooltips; use a dialog instead.
- For term definitions within text, use accessible footnotes.

**Importance** ★★★☆☆ (3/5)
*Evidence-based guidance for a deceptively tricky component.*

**Read in full?** Summary is enough
*The full post has the test results per screen reader.*

*Found via Smashing Newsletter #564.*
