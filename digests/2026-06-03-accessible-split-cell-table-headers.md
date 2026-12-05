---
date: 2026-06-03
url: https://meyerweb.com/eric/thoughts/2026/05/28/accessible-i-think-split-cell-table-headers/
tags: [engineering, design]
rating: 2
---

## [Accessible (I Think) Split-Cell Table Headers](https://meyerweb.com/eric/thoughts/2026/05/28/accessible-i-think-split-cell-table-headers/)

**Summary**
Some tables have a top-left header cell split by a diagonal line, labelling both the column headers and the row headers (Eric Meyer's example is from Apollo 16 documentation). Instead of stuffing two spans into one cell, he puts the two labels in two header rows of the `<thead>`. Accessibility experts pointed out that an incomplete second row fails WCAG 1.3.3, so the fix is to `rowspan="2"` the column headers. Visually, he positions the second row over the first and draws the diagonal with a linear gradient (an SVG would be better in production). Caveats: the two labels can overflow or overlap, and Safari doesn't support relative positioning on `<thead>`, which needs a workaround.

**Key takeaways**
- Use two header rows (with `rowspan` on the column headers) rather than two spans in one cell, so screen readers get proper header associations.
- Incomplete header rows can fail WCAG 1.3.3 — check with accessibility experts and real table navigation.
- Safari's lack of relative positioning on table sections is a known bug to work around.

**Importance** ★★☆☆☆ (2/5)
*A niche but well-reasoned accessibility pattern.*

**Read in full?** Summary is enough
*Open the CodePen if you need the exact CSS.*

*Found via Frontend Focus #744.*
