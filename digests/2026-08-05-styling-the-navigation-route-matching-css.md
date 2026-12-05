---
date: 2026-08-05
url: https://www.bram.us/2026/07/30/styling-the-navigation-declarative-route-and-navigation-matching-in-css/
tags: [engineering, design]
rating: 3
---

## [Styling the Navigation: Declarative Route and Navigation Matching in CSS](https://www.bram.us/2026/07/30/styling-the-navigation-declarative-route-and-navigation-matching-in-css/)

**Summary**
Bramus presents a Chrome proposal, css-navigation-1, for styling navigations by origin and destination without JavaScript. Today, varying View Transitions per page pair needs scripts intercepting navigation events. The proposal adds @route (naming URL patterns via url-pattern()), @navigation (matching ongoing navigations by from/to), :nav-source (the element that triggered navigation) and :link-to() (links by destination). It's still in design, behind a flag in Chrome Canary, with open questions on relative URL resolution and parameter matching.

**Key takeaways**
- Navigation-aware styling could move from JS into CSS.
- @route, @navigation, :nav-source and :link-to() are the proposed primitives.
- Not production-ready; feedback is being gathered.

**Importance** ★★★☆☆ (3/5)
*A glimpse of declarative cross-page transitions.*

**Read in full?** Summary is enough
*Experimental; read when it nears shipping.*

*Found via Frontend Focus #753.*
