---
date: 2026-06-17
url: https://nerdy.dev/prop-for-that
tags: [engineering, tooling]
rating: 2
---

## [Prop For That](https://nerdy.dev/prop-for-that)

**Summary**
Adam Argyle announces Prop For That, a small JavaScript library that exposes information CSS can't access yet as live custom properties. Instead of writing the same few lines of JS to copy a value into a CSS variable, you add a data attribute and the library keeps properties updated — for example a range input's value as a percentage to draw a filled track. Supported "live props" include pointer position (window and element-local), viewport and visual viewport sizes, element size and visibility, scrollbar sizes, input values and states (dirty, touched), select values, battery level and image colours. Each is a plugin loaded only when used.

**Key takeaways**
- Declaratively pipe JS-only data (pointer, sizes, input state) into CSS custom properties.
- Removes repetitive glue code for CSS-driven effects.
- Plugins load on demand, keeping it light.

**Importance** ★★☆☆☆ (2/5)
*Handy for creative CSS work; a library rather than a technique.*

**Read in full?** Summary is enough
*See the demos for ideas.*

*Found via Frontend Focus #746.*
