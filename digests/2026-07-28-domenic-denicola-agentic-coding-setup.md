---
date: 2026-07-28
url: https://domenic.me/agentic-coding-setup/
tags: [ai, devex, tooling, must-read]
rating: 5
---

## [My Agentic Coding Setup, July 2026](https://domenic.me/agentic-coding-setup/)

**Summary**
Domenic Denicola runs coding agents (Claude Code and Codex CLI) on a dedicated Ubuntu Server VM on his always-on home desktop, linked to his laptop and phone via Tailscale. The isolated VM and private network let him run agents with approvals disabled. Each agent works in its own Git worktree with its own dev-server port, and a small wrapper gives each dev server a tailnet-only HTTPS URL. He reviews changes in VS Code over Remote-SSH, syncs config, AGENTS.md and skills with chezmoi, pushes to GitHub often as a safety net, and can even report, fix and merge a production bug from his phone.

**Key takeaways**
- Isolate agents in a disposable VM so permissive settings are safe.
- Use one worktree and port per agent for parallel work.
- Sync AGENTS.md and skills across machines; push often as a safety net.

**Importance** ★★★★★ (5/5)
*A concrete, reproducible harness setup for running parallel agents safely.*

**Read in full?** Read in full
*Full of specific choices you can copy for your own agent environment.*

*Found via JavaScript Weekly #796.*
