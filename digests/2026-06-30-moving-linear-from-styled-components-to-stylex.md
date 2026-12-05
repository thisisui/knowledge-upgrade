---
date: 2026-06-30
url: https://www.skovhus.dev/blog/moving-linear-from-styled-components-to-stylex
tags: [engineering, ai, devex]
rating: 4
---

## [Moving Linear from styled-components to StyleX](https://www.skovhus.dev/blog/moving-linear-from-styled-components-to-stylex)

**Summary**
Linear is migrating its React apps from styled-components (runtime CSS-in-JS, now in maintenance mode) to StyleX, Meta's build-time atomic styling library. Kenneth Skovhus explains the goals: less runtime work, components with explicit styling contracts that are hard to restyle from outside, predictable style merging, and an actively maintained library. Coding agents couldn't migrate the code reliably on their own — styled-components allows too many ways to express the same thing — so the team built a deterministic codemod (now 500+ PRs and ~100,000 lines of tooling) and gave agents narrow, well-scoped tasks around it, with lint rules to stop old patterns returning. About 58% of files are converted, and page navigation renders about 30% faster.

**Key takeaways**
- For large migrations, pair a deterministic codemod with tightly scoped agent tasks; don't expect agents to migrate a flexible codebase unaided.
- Define the target foundation (variables, primitives, theming) before migrating, and use custom lint rules to block regressions.
- Removing runtime CSS-in-JS gave ~30% faster renders; stricter styling contracts also make future changes safer.

**Importance** ★★★★☆ (4/5)
*A real-world example of combining codemods, agents and lint rules for a large frontend migration.*

**Read in full?** Read in full
*The full post covers the migration steps and escape hatches (CSS Modules) in more detail.*

*Found via JavaScript Weekly #792.*
