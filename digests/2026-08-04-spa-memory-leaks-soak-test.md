---
date: 2026-08-04
url: https://denodell.com/blog/your-spa-is-leaking-memory-soak-test-it
tags: [engineering]
rating: 3
---

## [Your SPA Is Leaking Memory. Soak Test It](https://denodell.com/blog/your-spa-is-leaking-memory-soak-test-it)

**Summary**
Den Odell notes that SPAs stay open for hours without reloads, yet rarely get the soak tests backend teams use to catch slow leaks. His approach: a Playwright script repeats a user flow that returns to its start screen hundreds of times in one session, reading DOM node and event-listener counts via the Chrome DevTools Protocol before and after, and failing if they climb. Force GC twice, take a warm-up reading, and use a fake clock plus mocked network to compress hours of timers and polling into a short run.

**Key takeaways**
- Short E2E tests rarely expose slow memory leaks.
- Assert on listener and DOM-node counts after repeated flows.
- Fake time and mock network realistically to compress hours.

**Importance** ★★★☆☆ (3/5)
*A practical, automatable leak check for long-lived apps.*

**Read in full?** Summary is enough
*Read in full for the test code.*

*Found via JavaScript Weekly #797.*
