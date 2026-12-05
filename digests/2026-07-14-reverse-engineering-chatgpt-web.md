---
date: 2026-07-14
url: https://performance.dev/chatgpt
tags: [engineering, ai]
rating: 3
---

## [Reverse Engineering ChatGPT Web: How OpenAI Built for a Billion Users](https://performance.dev/chatgpt)

**Summary**
Dennis Brotzky reconstructs chatgpt.com's web stack from page source, bundles and network requests plus public talks. The app moved from Next.js to React Router 7 in framework mode, server-rendering the logged-out experience so visitors can start typing immediately. It relies on mainstream tools — Tailwind, Radix, TanStack Query, ProseMirror, CodeMirror — with server-evaluated feature flags inlined into the page, background bot defences and loading sequenced around when the composer becomes usable, including deferring startup imports until then.

**Key takeaways**
- At huge scale, server-rendered HTML with no login wall serves slow connections best.
- Boring, proven libraries scale; no proprietary framework needed.
- Optimise for time-to-typing: defer everything not needed for the composer.

**Importance** ★★★☆☆ (3/5)
*A rare look at how a massive AI product's frontend is built.*

**Read in full?** Summary is enough
*Read in full for the detailed stack breakdown.*

*Found via JavaScript Weekly #794.*
