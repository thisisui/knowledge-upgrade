---
date: 2026-06-17
url: https://blog.master.dev/the-scope-of-css-function/
tags: [engineering]
rating: 3
---

## [The Scope of CSS @function](https://blog.master.dev/the-scope-of-css-function/)

**Summary**
The second part of a series on CSS custom functions covers advanced patterns for library and component authors. Normally a CSS custom property is available to an element only if a parent in the DOM set it. Custom functions behave differently: they get a kind of closure scope from wherever they're called, so inside the function you can read any variable that exists in the calling element's context — as if the function were a child element inheriting them. Combined with `if()` and style queries, this lets you build functions that adapt to their context (such as a theme) and give users of your components a much nicer API.

**Key takeaways**
- `@function` bodies can read custom properties from the calling context, like a closure.
- That enables context-aware utilities without relying on rigid DOM structure.
- Combine with `if(style(...))` for theme- or state-aware functions.

**Importance** ★★★☆☆ (3/5)
*Powerful patterns for design-system CSS once support lands.*

**Read in full?** Read in full
*The examples are essential to understanding the scope behaviour.*

*Found via Frontend Focus #746.*
