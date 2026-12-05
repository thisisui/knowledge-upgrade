---
date: 2026-06-03
url: https://csswizardry.com/2026/06/front-ends-missing-metric-the-tbt-window/
tags: [engineering]
rating: 4
---

## [Front-End's Missing Metric: The TBT Window](https://csswizardry.com/2026/06/front-ends-missing-metric-the-tbt-window/)

**Summary**
Total Blocking Time (TBT) only counts long-task blocking that happens between First Contentful Paint (FCP) and Time to Interactive (TTI). Harry Roberts calls that interval the "TBT Window": if FCP or TTI moves, the window changes size and TBT can jump even when the JavaScript hasn't changed. In a client case, TBT went from 495 ms to 5,789 ms after an LCP improvement — a preload for the hero image added one network request, so the page no longer met TTI's "quiet network" rule, TTI moved out toward 20 seconds, and the window swallowed later long tasks. They kept the preload and changed how they read the metric instead.

**Key takeaways**
- Plot TBT alongside FCP and TTI (the window); if the window grew, TBT rising may not mean worse blocking.
- If TBT rises while the window stays the same, suspect genuinely new blocking work.
- Be suspicious of TBT "improvements" caused by a shrinking window, and ask your synthetic tools to show it.

**Importance** ★★★★☆ (4/5)
*An important nuance for anyone tracking performance metrics in CI or dashboards.*

**Read in full?** Read in full
*The full case study explains the TTI definition and the fix in detail.*

*Found via Frontend Focus #744.*
