---
date: 2026-08-04
url: https://zserge.com/posts/worst-htmx-ever/
tags: [engineering]
rating: 2
---

## [Let's Make the Worst htmx Ever](https://zserge.com/posts/worst-htmx-ever/)

**Summary**
Serge Zaitsev builds a minimal htmx clone in plain JavaScript: a click handler that fetches a URL and swaps the response into the page, then swap modes, a DOM scanner using MutationObserver to bind new content, custom trigger syntax, flexible target selectors, lifecycle events and server-header support such as redirects. Boosting, confirmations and loading indicators are added as small plugins without touching the core. A production version would still need better error handling and async cancellation.

**Key takeaways**
- htmx's core is scan attributes, send request, swap response.
- Lifecycle events make a tiny core extensible via plugins.
- Error handling and cancellation are what separate toys from libraries.

**Importance** ★★☆☆☆ (2/5)
*A fun way to understand how htmx works.*

**Read in full?** Summary is enough
*Read in full if you want to build along.*

*Found via JavaScript Weekly #797.*
