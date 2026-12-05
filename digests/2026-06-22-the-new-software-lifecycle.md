---
date: 2026-06-22
url: https://addyosmani.com/blog/new-sdlc-vibe-coding/
tags: [ai, engineering, devex, must-read]
rating: 5
---

## [The New Software Lifecycle](https://addyosmani.com/blog/new-sdlc-vibe-coding/)

**Summary**
Addy Osmani highlights the key ideas from a Google whitepaper he co-wrote, "The New SDLC With Vibe Coding". An agent is a model plus a harness — instructions and rule files, tools and MCP servers, sandboxes, orchestration and sub-agents, hooks and observability — roughly 10% model, 90% harness; changing only the harness has moved agents from outside the top 30 to the top 5 on a benchmark. Most agent failures are configuration failures, so debug the harness first. Context engineering is the main cost lever: static context (system instructions, AGENTS.md/CLAUDE.md, global memory, core guardrails) is reliable but paid on every call; dynamic context (skills, tool results, RAG) is paid only when needed. Verification separates vibe coding from engineering: tests for deterministic parts, evals for the rest — both output and trajectory.

**Key takeaways**
- Treat agent quality as a harness problem: tools, rules, guardrails and clean context.
- Keep static context lean and move task-specific knowledge into on-demand skills.
- Set the bar with evals — check both the final output and the path the agent took.

**Importance** ★★★★★ (5/5)
*A compact, authoritative model of harness and context engineering.*

**Read in full?** Read in full
*Includes reusable figures on phases, economics and where to start.*

*Found via Sidebar.io.*
