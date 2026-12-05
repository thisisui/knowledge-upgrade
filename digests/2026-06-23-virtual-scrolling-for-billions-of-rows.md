---
date: 2026-06-23
url: https://rednegra.net/blog/20260212-virtual-scroll/
tags: [engineering]
rating: 3
---

## [Virtual Scrolling for Billions of Rows](https://rednegra.net/blog/20260212-virtual-scroll/)

**Summary**
Sylvain Lesage explains five vertical-scrolling techniques used in HighTable, a React component (by Hyperparam) that displays billions of rows while staying performant and keyboard accessible. Starting from how scrolling works in a plain HTML table, he covers lazy loading of data, rendering only a slice of the table, "infinite pixels" to get past browsers' maximum element height, pixel-precise scrolling, and two-step random access for jumping to any row. HighTable also supports sorting, resizing, selection and cell-level keyboard navigation.

**Key takeaways**
- Render only the visible slice and load data lazily.
- Browsers cap element height, so huge tables need tricks to map scroll position to rows.
- Keep keyboard navigation and semantics working even in virtualised tables.

**Importance** ★★★☆☆ (3/5)
*Deep, practical techniques for large data UIs.*

**Read in full?** Read in full
*It's long, but each technique has demos and code.*

*Found via Smashing Newsletter #564.*
