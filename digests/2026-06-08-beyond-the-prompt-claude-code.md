---
date: 2026-06-08
url: https://arps18.github.io/posts/claude-code-mastery/
tags: [ai, devex, tooling]
rating: 5
---

## [Beyond the Prompt: Claude Code](https://arps18.github.io/posts/claude-code-mastery/)

**Summary**
Arpan Patel's long guide is for people who already use Claude Code and want to run it as a programmable agent rather than a chatbot. The core principle (from Boris Cherny) is to give Claude a way to verify its own work — tests, builds, screenshots — which he credits with a 2–3× quality boost. Practices: explore, plan, then code (plan mode via Shift+Tab); have a second, fresh session review the plan; reference files with `@path` and pipe errors in instead of describing them; delegate with a crisp brief rather than pair-programming line by line; and after a mistake, ask Claude to update CLAUDE.md so it doesn't repeat it. He explains the `.claude` directory as layered config: project vs global scope, CLAUDE.md, gitignored CLAUDE.local.md, settings.json (permissions, hooks, env, model), .mcp.json for shared MCP servers, and skills invoked with `/name`.

**Key takeaways**
- Always give the agent a way to check its own work; it's the biggest quality lever.
- Plan in read-only mode, review the plan with a fresh session, then execute.
- Turn every correction into a CLAUDE.md rule; keep shared config committed and personal notes in CLAUDE.local.md.

**Importance** ★★★★★ (5/5)
*A dense, practical reference for configuring Claude Code properly.*

**Read in full?** Read in full
*~27 minutes, with tables and examples worth bookmarking.*

*Found via Sidebar.io.*
