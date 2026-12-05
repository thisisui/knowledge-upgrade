---
date: 2026-07-21
url: https://tech.olx.com/handling-concurrency-on-the-web-with-web-locks-api-163b7e07eddd
tags: [engineering]
rating: 3
---

## [Handling Concurrency on the Web with Web Locks API](https://tech.olx.com/handling-concurrency-on-the-web-with-web-locks-api-163b7e07eddd)

**Summary**
Cesar Contreras (OLX) needed large file uploads to continue while users moved around the app across tabs, without duplicate work. He compares cross-tab coordination options — localStorage plus polling and the BroadcastChannel API — before adopting the Web Locks API, a browser-native mutex with atomic lock acquisition, automatic release when a tab closes or crashes, and non-blocking options. He walks through their useUploadCoordinator hook and notes other uses: background sync and any singleton task that must run in only one tab.

**Key takeaways**
- Use navigator.locks for cross-tab mutual exclusion.
- Locks release automatically when tabs close or crash.
- Good for uploads, background sync and other single-tab tasks.

**Importance** ★★★☆☆ (3/5)
*A useful, underused browser API with a real use case.*

**Read in full?** Summary is enough
*Read in full for the hook implementation.*

*Found via JavaScript Weekly #795.*
