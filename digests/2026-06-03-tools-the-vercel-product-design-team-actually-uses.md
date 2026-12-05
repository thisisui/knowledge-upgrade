---
date: 2026-06-03
url: https://www.hannahhearth.com/posts/tools-the-vercel-product-design-team-actually-uses
tags: [ai, design, tooling]
rating: 4
---

## [Tools the Vercel Product Design Team Actually Uses](https://www.hannahhearth.com/posts/tools-the-vercel-product-design-team-actually-uses)

**Summary**
Hannah Hearth summarises a design-tooling show-and-tell at Vercel. Everyone on the small team uses different tools, AI usage ranges from daily to sceptical, and AI tooling for design lags behind engineering. Concrete practices: one designer uses Codex as the main coding agent with a Claude "review" skill — Codex shares its plan, Claude critiques it (too complex? duplication? good API?), and Codex defends its choices, updating only when both agree. Others keep flow by running several parallel agent threads in Conductor (one for UX flows, one for state and data, one for small fixes). And because production now moves faster than design files, designers increasingly design directly from production code.

**Key takeaways**
- Have a second model review the first model's plan before coding (e.g. a Claude review skill for Codex).
- Run parallel, topic-scoped agent threads to stay in flow instead of waiting on one agent.
- Expect design files to lag production; designers who code can work from the live product.

**Importance** ★★★★☆ (4/5)
*Practical, current examples of how a design team configures AI tooling.*

**Read in full?** Read in full
*The full post lists more tools and links to the shared review skill.*

*Found via Frontend Focus #744.*
