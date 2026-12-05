---
date: 2026-06-24
url: https://cloudfour.com/thinks/ending-responsive-images/
tags: [engineering]
rating: 3
---

## [Ending Responsive Images](https://cloudfour.com/thinks/ending-responsive-images/)

**Summary**
Jason Grigsby responds to the claim that responsive images are 'done', arguing they're only partly solved. srcset and sizes exist because browsers fetch images before knowing the layout. Lazy loading removes that problem for below-the-fold images, since their size is known by fetch time, which makes sizes="auto" practical. Combined with Responsive Image Client Hints and an image-resizing server, srcset may become unnecessary for those images. Above-the-fold and hero images still need full responsive syntax, and Firefox and Safari don't support Client Hints yet.

**Key takeaways**
- Lazy-loaded images can use sizes="auto".
- Client Hints plus a resizing server could replace srcset for them.
- Hero images must not be lazy-loaded and still need full syntax.

**Importance** ★★★☆☆ (3/5)
*Clarifies the current state of responsive images.*

**Read in full?** Summary is enough
*The summary covers the practical guidance.*

*Found via Frontend Focus #747.*
