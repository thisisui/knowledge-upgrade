---
date: 2026-07-28
url: https://medium.engineering/how-we-built-the-new-table-of-contents-feature-c3825d8c279d
tags: [engineering, product]
rating: 2
---

## [How Medium Built Its New Table of Contents Feature](https://medium.engineering/how-we-built-the-new-table-of-contents-feature-c3825d8c279d)

**Summary**
Scott Batson explains how Medium built its table of contents. Instead of copying a Chrome extension that injected a heading list into posts, they generate it at render time from the finished body model (posts are stored as revisions replayed into a final version). H2 and H3 headings become top-level entries with H4s nested beneath; title, subtitle and kicker are excluded. On desktop, a right-margin indicator highlights the current section while scrolling, using a sliding window for long lists; mobile needed a separate design, and posts with a single heading hide the feature.

**Key takeaways**
- Generate navigation from source content so it stays accurate.
- Don't inject markup into user content.
- Design for edge cases and different devices.

**Importance** ★★☆☆☆ (2/5)
*A tidy product-engineering case study.*

**Read in full?** Summary is enough
*The summary covers the approach.*

*Found via JavaScript Weekly #796.*
