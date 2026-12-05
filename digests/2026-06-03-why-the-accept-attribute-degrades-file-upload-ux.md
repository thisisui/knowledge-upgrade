---
date: 2026-06-03
url: https://adamsilver.io/blog/why-the-accept-attribute-degrades-file-upload-ux/
tags: [design, engineering]
rating: 3
---

## [Why the accept Attribute Degrades File Upload UX](https://adamsilver.io/blog/why-the-accept-attribute-degrades-file-upload-ux/)

**Summary**
The `accept` attribute on a file input restricts which file types can be picked, greying out the rest in the file dialog. Adam Silver argues it makes the experience worse: greyed-out files are hard to read, many users don't notice the styling and keep clicking files that won't select, and the interface feels broken. Hint text listing accepted types helps, but research shows many people don't read or remember it. Better to drop `accept` and show a clear error message when the wrong type is chosen. `accept` also only checks type (not size), can be bypassed by drag-and-drop, and isn't supported everywhere, so you need error handling anyway.

**Key takeaways**
- Don't rely on `accept`; validate the file and show a clear, specific error instead.
- Still state accepted types and size limits in hint text, but don't depend on people reading it.
- You must handle invalid files regardless, because `accept` is easy to bypass.

**Importance** ★★★☆☆ (3/5)
*A concrete, research-backed form UX tip.*

**Read in full?** Summary is enough
*The summary covers the argument and the alternative.*

*Found via Frontend Focus #744.*
