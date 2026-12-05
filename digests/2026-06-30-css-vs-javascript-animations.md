---
date: 2026-06-30
url: https://www.joshwcomeau.com/animation/css-vs-javascript/
tags: [engineering]
rating: 3
---

## [CSS vs. JavaScript](https://www.joshwcomeau.com/animation/css-vs-javascript/)

**Summary**
Josh W. Comeau tests the common belief that CSS animations perform better than JavaScript ones. The extra calculation JavaScript does each frame is not the problem — modern browsers handle it in a fraction of a millisecond. The real difference is where the work runs: a `requestAnimationFrame` loop runs on the main thread, so it stutters whenever the app is busy (rendering, parsing a fetch response), while CSS transitions and keyframes run on a separate thread. Libraries differ too: Motion uses the Web Animations API, which hooks into the same engine as CSS and stays smooth, while a main-thread library does not. Which property you animate also matters; `transform` avoids layout and paint work.

**Key takeaways**
- Prefer CSS transitions/keyframes or the Web Animations API; they keep running when the main thread is blocked.
- If you need a JS library, pick one built on WAAPI (e.g. Motion) for smoothness under load.
- Animate `transform` and `opacity` where possible; most other properties trigger layout or paint work.

**Importance** ★★★☆☆ (3/5)
*Clear explanation of a common performance myth, with interactive demos.*

**Read in full?** Read in full
*The interactive demos showing animations under a blocked main thread are the best part.*

*Found via Smashing Newsletter #565.*
