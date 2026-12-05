---
date: 2026-06-30
url: https://www.debugbear.com/blog/no-vary-search
tags: [engineering]
rating: 3
---

## [Smarter Website Caching With No-Vary-Search](https://www.debugbear.com/blog/no-vary-search)

**Summary**
Caches normally use the full URL as the key, so `/products` and `/products?utm_source=twitter` are stored separately even when the page is identical. That lowers hit rates in browsers and CDNs and sends more traffic to the origin; teams work around it with vendor-specific URL rewriting. Jakub Andrzejewski explains the new `No-Vary-Search` HTTP response header, which tells caches which query parameters should not affect matching. You can ignore named parameters (e.g. tracking ones), ignore all of them, ignore parameter order, or ignore everything except a listed set. The feature is still experimental and syntax details are settling.

**Key takeaways**
- `No-Vary-Search: params=("utm_source" "utm_campaign")` lets tracking-parameter variants share one cache entry (space-separated, not commas).
- `key-order` treats `?a=1&b=2` and `?b=2&a=1` as the same page.
- Only use it when the parameters genuinely don't change the response; it is experimental, so test support first.

**Importance** ★★★☆☆ (3/5)
*A simple header with real cache-hit benefits for sites with lots of query-string variants.*

**Read in full?** Summary is enough
*The summary covers the main patterns; read the full post for edge cases and when to avoid it.*

*Found via Smashing Newsletter #565.*
