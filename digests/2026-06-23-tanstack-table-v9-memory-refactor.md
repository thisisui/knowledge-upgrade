---
date: 2026-06-23
url: https://tanstack.com/blog/tanstack-table-v9-memory-performance
tags: [engineering]
rating: 3
---

## [How an Underrated Refactor Saved 90% Memory Usage](https://tanstack.com/blog/tanstack-table-v9-memory-performance)

**Summary**
TanStack Table V9 uses up to about 90% less memory than V8 for large tables. Besides V9's new state management and pay-for-what-you-use plugin system, one of the biggest wins came from a subtle internal refactor of how row and cell objects are created. Kevin Van Cott explains how they measured memory, what V8 did, what V9 does instead, and why they didn't simply switch to JavaScript classes. Result: where V8 hit browser memory limits around 1–1.5 million rows, V9 can handle roughly 10–16 million rows before reaching 4 GB in their benchmarks — about 10× more headroom, though most apps shouldn't load that much data client-side anyway.

**Key takeaways**
- Per-object overhead matters when you create millions of rows and cells.
- Measure memory with benchmarks before and after structural changes.
- Even with better scalability, prefer server-side pagination for huge datasets.

**Importance** ★★★☆☆ (3/5)
*A good lesson in memory-efficient object design for data-heavy UIs.*

**Read in full?** Read in full
*The refactor details are the interesting part.*

*Found via JavaScript Weekly #791.*
