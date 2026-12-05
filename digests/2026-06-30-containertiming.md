---
date: 2026-06-30
url: https://www.linkedin.com/posts/erwinhofman_rum-containertiming-api-share-7460973030924652544-Bz46/
tags: [engineering, tooling]
rating: 2
---

## [Meet containertiming](https://www.linkedin.com/posts/erwinhofman_rum-containertiming-api-share-7460973030924652544-Bz46/)

**Summary**
The `elementtiming` HTML attribute lets you measure when images and text nodes are painted. A newer attribute, `containertiming`, extends that to whole sections or components: divs (for example an embedded map), data tables, forms, iframes and even cookie notices. It was proposed by Bloomberg, implemented in Chrome by Igalia, and is still experimental (origin trial). Erwin Hofman's short post introduces it and notes that a little JavaScript is needed to collect the timings, which real-user-monitoring tools can then report.

**Key takeaways**
- `containertiming` measures paint timing for any container, not just single images or text.
- Useful for tracking when key UI blocks (tables, forms, consent banners) actually appear for users.
- Still experimental — test behind the origin trial before relying on it.

**Importance** ★★☆☆☆ (2/5)
*A promising performance metric to watch, but not production-ready.*

**Read in full?** Summary is enough
*It is a short LinkedIn post; the summary covers it.*

*Found via Smashing Newsletter #565.*
