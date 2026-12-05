---
date: 2026-06-30
url: https://css-tricks.com/css-states-and-javascript-events/
tags: [engineering]
rating: 3
---

## [The Shifting Line Between CSS States and JavaScript Events](https://css-tricks.com/css-states-and-javascript-events/)

**Summary**
CSS keeps gaining pseudo-classes that cover things we used to do with JavaScript event listeners. Daniel Schwarz tours them: `:hover` and `:active` map to pointer events, `:focus` and `:focus-visible` to focus/blur (with the browser deciding when a focus ring should show), `:focus-within` and `:has()` let a parent react to a child, and `:checked` replaces many `change` listeners — plus newer states tied to elements such as `<details>`. Pseudo-classes describe states rather than events, but in practice they often remove the need for a listener. He ends with the proposed `event-trigger` syntax from the Animation Triggers spec, which would let CSS react to events directly, a bit like invoker commands for CSS.

**Key takeaways**
- Before writing a listener just to toggle a style, check whether a pseudo-class already expresses that state.
- `:focus-visible` encodes browser heuristics you can't easily reproduce; in JS, query it with `element.matches(':focus-visible')`.
- `form:has(:focus)` and `form:focus-within` are equivalent ways to style a parent based on a child's state.

**Importance** ★★★☆☆ (3/5)
*A handy reference for replacing small bits of JavaScript with CSS.*

**Read in full?** Summary is enough
*Read the full article if you want the `event-trigger` examples.*

*Found via JavaScript Weekly #792 and Frontend Focus #748.*
