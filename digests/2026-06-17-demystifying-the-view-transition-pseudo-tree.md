---
date: 2026-06-17
url: https://blog.master.dev/demystifying-the-view-transition-pseudo-tree/
tags: [engineering]
rating: 3
---

## [Demystifying the View Transition Pseudo Tree](https://blog.master.dev/demystifying-the-view-transition-pseudo-tree/)

**Summary**
When a view transition starts, the browser adds a tree of pseudo-elements on top of the page as a snapshot overlay: `::view-transition`, then a `::view-transition-group` per named element, each containing an `::view-transition-image-pair` with `-old` and `-new` snapshots. By default only the root (`html`) has a `view-transition-name`, and its group covers the whole page — which is why a site can't be interacted with during a transition. Giving an element its own `view-transition-name` pulls it out of the root and puts it on top in the tree. The article explains what each pseudo-element does and which one to target to customise different parts of an animation.

**Key takeaways**
- Each named element gets its own group, image pair, and old/new snapshots.
- The root overlay blocks interaction for the duration of the transition.
- Target the group for timing and position, old/new for crossfade effects; inspect the tree in DevTools.

**Importance** ★★★☆☆ (3/5)
*A clear mental model for customising view transitions.*

**Read in full?** Summary is enough
*Read the full post for each pseudo-element's styling examples.*

*Found via Frontend Focus #746.*
