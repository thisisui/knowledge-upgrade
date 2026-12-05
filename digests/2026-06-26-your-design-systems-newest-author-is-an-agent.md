---
date: 2026-06-26
url: https://blog.murphytrueman.com/your-design-systems-newest-author-is-an-agent/
tags: [ai, design, engineering]
rating: 4
---

## [Your Design System's Newest Author Is an Agent](https://blog.murphytrueman.com/your-design-systems-newest-author-is-an-agent/)

**Summary**
A year ago Murphy Trueman predicted that AI agents would become readers of design systems — parsing components and tokens to generate code. This follow-up says the agents are now also writing to them: through Figma's MCP tool and built-in agent, Storybook's MCP server, DESIGN.md and SKILL.md files, agents place real components on the canvas, change token values, write documentation and even edit the instruction files that guide them. Governance models built on human authorship (a designer drafts, the team reviews, a code owner approves) were not built for this volume. The central risk is review: if nobody owns checking agent output at the speed it is produced, the system drifts, and the reasoning behind changes is lost because prompts are not a durable record.

**Key takeaways**
- Agents write to design systems in four ways: canvas changes, token edits, documentation, and the agent-facing files themselves.
- Treat tokens as a versioned API: an agent's proposed value change should land as a pull request with a reviewer and changelog, not an in-place edit.
- Write component descriptions around purpose, not appearance — they are now the spec an agent builds from — and give every kind of agent-written change a named review owner.

**Importance** ★★★★☆ (4/5)
*A clear, practical picture of what "agent-ready" governance means once agents can edit, not just read, your system.*

**Read in full?** Read in full
*The full piece links to the author's readiness checklist and earlier posts on tokens as infrastructure and agent files.*
