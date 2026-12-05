---
date: 2026-07-07
url: https://medal.tv/blog/posts/w-key-in-frontend-synergizing-technology-and-product
tags: [engineering, devex]
rating: 3
---

## [W-Key in Frontend: How Medal Cut Its Electron Bundle from 40MB to 2.7MB](https://medal.tv/blog/posts/w-key-in-frontend-synergizing-technology-and-product)

**Summary**
Rick Zhang describes modernising Medal's Electron frontend, where legacy components blocked dependency upgrades and new features made refactoring harder. The team moved into a monorepo with PNPM, adopted Vite and then unified production builds on Vite, and prioritised deleting unused code. With one build system, they attacked bundle size: removing a component barrel file, externalising sound files, preferring ESM for better tree-shaking, and dynamic imports — taking the bundle from about 40MB to 2.7MB — then replaced old component libraries. Developer happiness was treated as a core goal throughout.

**Key takeaways**
- Delete code first — it's code you no longer have to modernise.
- A single build system makes bundle work much easier.
- Barrel files and non-ESM imports quietly bloat bundles.

**Importance** ★★★☆☆ (3/5)
*Concrete bundle-size wins applicable to any JS app.*

**Read in full?** Summary is enough
*The full post is a fun read but the key steps are above.*

*Found via JavaScript Weekly #793.*
