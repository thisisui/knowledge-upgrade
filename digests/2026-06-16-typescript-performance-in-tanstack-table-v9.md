---
date: 2026-06-16
url: https://tanstack.com/blog/tanstack-table-v9-typescript-performance
tags: [engineering, devex]
rating: 3
---

## [TypeScript Performance in TanStack Table V9](https://tanstack.com/blog/tanstack-table-v9-typescript-performance)

**Summary**
TanStack Table V9 replaced V8's single, everything-included `Table<TData>` type with a more modular, feature-based type API, which enables tree-shaking and per-table extension but made TypeScript do much more work — editors felt sluggish in the alphas. Kevin Van Cott explains how the team measured where the type-checking cost came from and fixed it, cutting type-checking work by 62–86% across packages and 36–79% across the docs examples, so the editor feels instant again. One of the biggest wins came from an underused TypeScript feature that turned a trade-off into an across-the-board improvement.

**Key takeaways**
- Richer, composable library types can slow editors significantly; measure type-check cost, don't guess.
- Targeted type-level changes can cut checking work by more than half.
- Library authors should treat type performance as part of the developer experience.

**Importance** ★★★☆☆ (3/5)
*Useful for anyone writing typed libraries or fighting slow TypeScript.*

**Read in full?** Read in full
*The specific techniques and measurements are in the full post.*

*Found via JavaScript Weekly #790.*
