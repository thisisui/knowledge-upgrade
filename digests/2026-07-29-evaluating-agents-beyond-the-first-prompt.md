---
date: 2026-07-29
url: https://www.philschmid.de/evocode-bench
tags: [ai, research, engineering, must-read]
rating: 5
---

## [Evaluating Agents Beyond the First Prompt](https://www.philschmid.de/evocode-bench)

**Summary**
Philipp Schmid covers EvoCode-Bench, a multi-turn coding benchmark of 26 tasks spanning 227 sequential rounds in a persistent workspace with evolving requirements — closer to real agent use than single-prompt benchmarks. Single-turn scores dramatically overstate reliability: agents do well on clean code but much worse building on their own past work (about 4× worse for lower-tier models, 1.4–1.8× for frontier models), and over 57% of multi-turn failures happen on rounds models solve easily from a clean state. Rankings shift, pass rates fall sharply as rounds accumulate, and regressions — not missing features — are the real bottleneck.

**Key takeaways**
- Evaluate agents over multiple turns on their own accumulated work.
- Regressions, not missing features, dominate long-session failures.
- Single-turn leaderboards can mislead model choice.

**Importance** ★★★★★ (5/5)
*Essential perspective on how to evaluate agents realistically.*

**Read in full?** Read in full
*The findings should change how you design agent evals.*

*Found via Sidebar.io.*
