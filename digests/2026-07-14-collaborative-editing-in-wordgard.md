---
date: 2026-07-14
url: https://marijnhaverbeke.nl/blog/collaborative-editing-wordgard.html
tags: [engineering]
rating: 3
---

## [Collaborative Editing in Wordgard](https://marijnhaverbeke.nl/blog/collaborative-editing-wordgard.html)

**Summary**
Marijn Haverbeke (ProseMirror, CodeMirror) explains collaborative editing in his new rich-text editor Wordgard, using operational transformation on a tree-shaped document viewed as a token sequence. Transforming two valid changes can produce invalid structure (unbalanced tags, schema violations), so the system detects and repairs these during transformation, on both sides, to avoid duplicate fixes or correction loops. Unlike earlier designs, the server transforms incoming changes instead of rejecting stale ones, so slow clients aren't starved. Clients keep at most one in-flight change set and group other edits to limit expensive transformations.

**Key takeaways**
- Tree documents need repair of invalid structures after transformation.
- Server-side transformation is fairer to slow clients.
- Limit in-flight changes and group edits to keep transformation manageable.

**Importance** ★★★☆☆ (3/5)
*Expert insight into building real-time collaborative editors.*

**Read in full?** Summary is enough
*Read in full only if you build collaboration features.*

*Found via JavaScript Weekly #794.*
