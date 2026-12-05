---
date: 2026-07-01
url: https://www.alwaystwisted.com/articles/modes-and-themes-that-stick-building-a-persistent-toggle-solution
tags: [engineering, design]
rating: 3
---

## [Modes and Themes That Stick: Building a Persistent Toggle Solution](https://www.alwaystwisted.com/articles/modes-and-themes-that-stick-building-a-persistent-toggle-solution)

**Summary**
Stuart Robson separates two ideas many sites mix up: the mode (light or dark) and the theme (accent colour or visual identity), stored in separate `data-mode` and `data-theme` attributes so they combine freely. He builds the controls in three progressively enhanced layers: native radio buttons in fieldsets (correct semantics and keyboard behaviour for free), a small blocking script in the `<head>` that applies the saved choice before first paint to avoid a flash of the wrong theme, and `localStorage` persistence with proper handling of a "System" option. Then a twist: he removed the toggle from his own site, because he had no evidence people used it and maintaining it wasn't worth it.

**Key takeaways**
- Keep mode and theme as separate attributes; use native radio inputs for mutually exclusive choices.
- Apply the stored preference with a tiny blocking head script to avoid a flash of incorrect theme.
- Persisting preferences has a cost — sometimes respecting the system setting alone is the better trade-off.

**Importance** ★★★☆☆ (3/5)
*A solid, accessible implementation pattern with an honest note on when not to build it.*

**Read in full?** Summary is enough
*The full post has the complete code and accessibility notes.*

*Found via Frontend Focus #748.*
