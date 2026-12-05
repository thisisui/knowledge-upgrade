---
date: 2026-06-03
url: https://developer.chrome.com/blog/html-in-canvas-origin-trial
tags: [engineering]
rating: 3
---

## [Introducing the HTML-in-Canvas API Origin Trial](https://developer.chrome.com/blog/html-in-canvas-origin-trial)

**Summary**
Web apps with heavy graphics have had to choose between the DOM (text layout, accessibility, translation, find-in-page, autofill, zoom) and `<canvas>`/WebGL/WebGPU (low-level pixel performance for games and apps like Figma or Google Docs). Drawing UI into a canvas means losing all the built-in browser features and rebuilding things like text layout yourself. Chrome's experimental HTML-in-Canvas API, in origin trial, lets you draw real DOM content into a 2D canvas or a WebGL/WebGPU texture while keeping it interactive and accessible. The API has already changed since this post based on feedback, so check the current docs.

**Key takeaways**
- HTML-in-Canvas aims to combine DOM semantics and accessibility with canvas/GPU rendering.
- Useful for 3D scenes, games and editors that need real text, forms or accessible UI inside the canvas.
- Experimental: implementation details have changed since announcement; follow the latest documentation.

**Importance** ★★★☆☆ (3/5)
*A potentially big shift for canvas-heavy apps; not production-ready yet.*

**Read in full?** Summary is enough
*Check the current HTML-in-Canvas docs rather than the original post for code.*

*Found via Frontend Focus #744.*
