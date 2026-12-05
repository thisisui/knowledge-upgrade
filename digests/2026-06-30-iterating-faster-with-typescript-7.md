---
date: 2026-06-30
url: https://code.visualstudio.com/blogs/2026/06/26/iterating-faster-with-ts-7
tags: [engineering, devex, tooling]
rating: 4
---

## [Iterating Faster with TypeScript 7](https://code.visualstudio.com/blogs/2026/06/26/iterating-faster-with-ts-7)

**Summary**
TypeScript 7 is a full rewrite of the TypeScript compiler and language tooling in Go, often more than ten times faster than the JavaScript-based version. The VS Code team describes how they adopted it while it was still being built, starting in summer 2025. Instead of a big-bang switch, they moved in small, reversible steps on the main branch — first low-risk areas, then the core codebase — over about six months. That lowered risk and gave the TypeScript team early, high-quality bug reports, with VS Code's code acting as an informal regression suite for each nightly. The payoff: type-checking VS Code's source dropped from about 36 seconds to 5, and the watch build from about 80 seconds to 20, speeding up the edit loop for developers and coding agents alike.

**Key takeaways**
- Adopt big tooling changes incrementally on the main branch, starting with low-impact areas, so each step is easy to revert.
- Early adoption of a pre-release tool pays off when you feed bugs back and your codebase becomes its regression test.
- TypeScript 7 delivers large build and type-check speedups (36s → 5s here), which also makes agent-driven edit/check loops faster.

**Importance** ★★★★☆ (4/5)
*A concrete migration playbook and real numbers for anyone planning to move a large codebase to TypeScript 7.*

**Read in full?** Read in full
*The full post walks through each adoption phase and the specific problems they hit.*

*Found via JavaScript Weekly #792.*
