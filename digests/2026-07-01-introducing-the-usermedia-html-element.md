---
date: 2026-07-01
url: https://developer.chrome.com/blog/usermedia-html-element
tags: [engineering, product]
rating: 3
---

## [Introducing the `<usermedia>` HTML Element](https://developer.chrome.com/blog/usermedia-html-element)

**Summary**
Chrome 151 adds `<usermedia>`, a declarative HTML element for camera and microphone access, following the `<geolocation>` element in Chrome 144. Instead of calling `getUserMedia()` from script and triggering a permission prompt, the user clicks the element, the browser handles the prompt, and your app receives a `MediaStream`. Because the browser gets a trusted signal of user intent, it can also offer a simple way back for users who previously blocked access, without sending them into browser settings. Origin-trial data was strong: Cisco saw users who had first declined grant access in over 65% of cases (versus about 10% with old prompts), and Zoom reported about 47% fewer camera and microphone capture errors.

**Key takeaways**
- `<usermedia>` replaces script-triggered `getUserMedia()` prompts with a user-activated control that returns a `MediaStream`.
- It provides a recovery path for previously blocked permissions, a long-standing pain point.
- Part of the "Capability Elements" family (after `<geolocation>`); check browser support before relying on it.

**Importance** ★★★☆☆ (3/5)
*Relevant to any web app using camera or mic; a better permission UX with real data behind it.*

**Read in full?** Read in full
*The full post includes code examples and how to handle fallbacks.*

*Found via Frontend Focus #748.*
