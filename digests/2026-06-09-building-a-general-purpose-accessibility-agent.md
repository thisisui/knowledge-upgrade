---
date: 2026-06-09
url: https://github.blog/ai-and-ml/github-copilot/building-a-general-purpose-accessibility-agent-and-what-we-learned-in-the-process/
tags: [ai, engineering, devex]
rating: 4
---

## [Building a General-Purpose Accessibility Agent](https://github.blog/ai-and-ml/github-copilot/building-a-general-purpose-accessibility-agent-and-what-we-learned-in-the-process/)

**Summary**
Eric Bailey describes GitHub's experimental accessibility agent, which answers engineers' accessibility questions in Copilot CLI and VS Code and automatically fixes simple, objective issues in front-end pull requests. Its architecture: a parent orchestrator with two sandboxed sub-agents — a read-only reviewer that researches and audits, and an implementer that applies fixes or writes guidance — exchanging structured, templated output instead of chatting, which improves traceability and saves tokens. Work runs in fixed phases (research, code audit, reporting) backed by skills, a complexity script gates code changes, and risky patterns such as drag and drop, toasts and data grids are escalated to human experts. It has reviewed 3,535 PRs with a 68% resolution rate.

**Key takeaways**
- Split agents into reviewer and implementer roles with structured hand-offs and fixed phases.
- Ground the agent in manually audited issues; it improves output markedly.
- Set clear limits and escalation paths; about a third of WCAG A/AA criteria can't be checked automatically, so humans stay essential.

**Importance** ★★★★☆ (4/5)
*A well-documented real-world agent architecture worth copying for other review tasks.*

**Read in full?** Read in full
*The full post shows the phase diagram and skills used.*

*Found via Sidebar.io.*
