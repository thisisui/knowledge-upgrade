---
date: 2026-07-22
url: https://ishadeed.com/article/fifa-layout/
tags: [engineering, design]
rating: 3
---

## [Rebuilding FIFA's Standings Layout with CSS Subgrid](https://ishadeed.com/article/fifa-layout/)

**Summary**
Ahmad Shadeed recreates FIFA's tournament bracket in CSS. FIFA's markup splits related columns into separate elements, so he proposes one container per round. A main grid defines columns and rows, and each round uses subgrid to inherit the parent's tracks so items line up across the whole bracket. Start and end items are pinned with negative line numbers rather than hard-coded columns. Flexbox with equal flex sizing centres matches vertically more reliably than align-items, and a simpler grid handles small screens.

**Key takeaways**
- Subgrid lets nested elements share the parent grid's tracks.
- Negative line numbers avoid hard-coding column positions.
- Equal flex distribution centres items reliably across columns.

**Importance** ★★★☆☆ (3/5)
*A practical, visual subgrid case study.*

**Read in full?** Read in full
*The interactive demos make the techniques clear.*

*Found via Frontend Focus #751.*
