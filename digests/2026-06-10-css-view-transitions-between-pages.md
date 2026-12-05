---
date: 2026-06-10
url: https://www.rotecodefraktion.de/en/blog/css-view-transitions-zwischen-seiten/
tags: [engineering, design]
rating: 3
---

## [CSS Can Now Animate Between Pages: View Transitions Without JavaScript](https://www.rotecodefraktion.de/en/blog/css-view-transitions-zwischen-seiten/)

**Summary**
Smooth page-to-page transitions used to be a reason to build a single-page app. Cross-document view transitions make them possible for ordinary multi-page sites: add `@view-transition { navigation: auto; }` to every participating page and the browser crossfades between pages on navigation — no JavaScript, router or library. It only works within the same origin and requires both pages to share the CSS. David Krcek then shows how to customise the effect using the generated pseudo-elements (`::view-transition-group`, `-old`, `-new`): changing duration and timing on the group, replacing the crossfade with custom keyframes, and naming elements to animate them individually between pages.

**Key takeaways**
- One `@view-transition` rule enables animated navigation on static and server-rendered sites.
- Style `::view-transition-group(root)` for timing; use `-old`/`-new` with keyframes for custom effects.
- Same-origin only; keep a shared stylesheet across pages.

**Importance** ★★★☆☆ (3/5)
*A practical intro to app-like transitions without SPA complexity.*

**Read in full?** Summary is enough
*Read the full post for custom keyframe examples.*

*Found via Frontend Focus #745.*
