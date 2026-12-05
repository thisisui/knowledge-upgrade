---
date: 2026-06-03
url: https://www.jayfreestone.com/writing/intentional-render-blocking-javascript/
tags: [engineering]
rating: 3
---

## [Intentionally Blocking Rendering with JavaScript](https://www.jayfreestone.com/writing/intentional-render-blocking-javascript/)

**Summary**
Scripts should almost always be `async` or `defer`, but sometimes a component needs JavaScript to measure layout before it looks right. Jay Freestone lists the options: accept a flash of the wrong layout, hide the component until JS reveals it (risking layout shift), or block rendering until the script runs. An ordinary blocking script isn't enough — the browser may still paint content above it, and a custom element defined before its children are parsed can't read them. The cleaner tool is the `blocking="render"` attribute on a script, which tells the browser not to render until that script has run, guaranteeing the component never shows its default state.

**Key takeaways**
- Parser-blocking scripts don't guarantee no flash; the browser may still paint earlier chunks.
- Define custom elements after their children are parsed if the constructor needs to read them.
- Use `<script blocking="render">` sparingly when a component truly must be correct on first paint.

**Importance** ★★★☆☆ (3/5)
*A useful, little-known attribute for avoiding layout flashes.*

**Read in full?** Summary is enough
*The full post includes example markup and support notes.*

*Found via Frontend Focus #744.*
