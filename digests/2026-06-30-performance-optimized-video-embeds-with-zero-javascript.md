---
date: 2026-06-30
url: https://blog.master.dev/performance-optimized-video-embeds-with-zero-javascript/
tags: [engineering]
rating: 3
---

## [Performance-Optimized Video Embeds with Zero JavaScript](https://blog.master.dev/performance-optimized-video-embeds-with-zero-javascript/)

**Summary**
Embedded video players (like YouTube's) load heavy resources whether or not anyone presses play, and script-based lazy-loading fixes can still cause layout shift when the video sits in the first screen. Stefan Bauer's technique uses the native `<details>` and `<summary>` elements: the summary shows a thumbnail and play icon, and the real iframe sits inside the details element, so it only loads once the user opens it. Because the hidden content is not part of the initial viewport, lazy-loading it doesn't hurt Largest Contentful Paint the way lazy-loading visible content can. A few lines of CSS make the summary look like a video placeholder and hide it once the details are open.

**Key takeaways**
- Wrap the embed in `<details>`; use a same-aspect-ratio thumbnail plus SVG play button as the `<summary>`.
- Content inside closed `<details>` isn't rendered, so the iframe loads only on interaction — no JavaScript needed.
- Works above the fold without hurting LCP or causing layout shift, unlike some script-based approaches.

**Importance** ★★★☆☆ (3/5)
*A neat, reusable pattern for any page with embedded video.*

**Read in full?** Read in full
*The full post has the complete HTML/CSS and a demo.*

*Found via Smashing Newsletter #565.*
