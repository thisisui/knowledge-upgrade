---
date: 2026-06-10
url: https://ericwbailey.design/published/you-probably-shouldnt-be-annotating-focus-order/
tags: [design, engineering]
rating: 3
---

## [You Probably Shouldn't Be Annotating Focus Order](https://ericwbailey.design/published/you-probably-shouldnt-be-annotating-focus-order/)

**Summary**
Designers often add focus-order annotations to handoff files. Eric Bailey argues this is usually unnecessary: with semantic HTML, buttons, links and form fields receive keyboard focus automatically, and focus should follow reading order, which a sensible top-to-bottom HTML structure already provides. Annotations are only worth it when the HTML order has to differ from the visual reading order, or for complex custom components. A better use of effort is to test the built page by pressing Tab: check every interactive element shows a visible focus indicator and that focus moves logically without skipping anything, document your assumptions, and file bugs when it doesn't. Progress over perfection.

**Key takeaways**
- Rely on semantic HTML and reading order instead of annotating every focus stop.
- Annotate only when DOM order diverges from reading order or for complex widgets.
- Test with the Tab key for visible focus and logical order, and file bugs.

**Importance** ★★★☆☆ (3/5)
*Saves design time and focuses accessibility effort where it matters.*

**Read in full?** Summary is enough
*The summary covers the advice.*

*Found via Frontend Focus #745.*
