---
date: 2026-06-09
url: https://addyosmani.com/blog/loop-engineering/
tags: [ai, devex, engineering]
rating: 5
---

## [Loop Engineering](https://addyosmani.com/blog/loop-engineering/)

**Summary**
Addy Osmani defines loop engineering as replacing yourself as the person who prompts the agent: you design a system that finds work, hands it out, checks it, records what's done and decides what's next. It sits one level above harness engineering (the environment a single agent runs in). A loop needs five pieces plus memory: scheduled automations for discovery and triage, worktrees so parallel agents don't collide, skills to encode project knowledge, plugins and connectors to reach your tools, and sub-agents so one proposes and another checks. The memory is a file or board outside the conversation that tracks done and next, because the agent forgets between runs but the repo doesn't. Both the Codex app and Claude Code now ship all five primitives, so the loop design can be tool-agnostic. He stays sceptical and warns to watch token costs.

**Key takeaways**
- Build loops from automations, worktrees, skills, connectors and sub-agents, plus on-disk memory.
- Use a separate checker sub-agent; never let the generator grade itself.
- Design loops to be tool-agnostic and keep a close eye on token spend.

**Importance** ★★★★★ (5/5)
*The reference explainer for loop engineering; pairs with "Writing Loops, Not Prompts".*

**Read in full?** Read in full
*Includes a mapping table of each primitive in Codex vs Claude Code.*

*Found via Sidebar.io.*
