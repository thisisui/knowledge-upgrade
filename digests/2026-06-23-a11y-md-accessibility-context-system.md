---
date: 2026-06-23
url: https://github.com/fecarrico/A11Y.md
tags: [ai, engineering, tooling]
rating: 4
---

## [A11Y.md: An Accessibility Context System for Developers and AI](https://github.com/fecarrico/A11Y.md)

**Summary**
Felipe Carrico's A11Y.md treats accessibility as a context file that coding agents load before building anything, like `.gitignore`, ESLint config or CLAUDE.md are canonical in a repo. It's framed not as guidance but as a validation protocol: a platform-agnostic core (POUR principles, compliance profiles, severity levels, governance) aligned to WCAG 2.2 AA, with references for web and a translation layer for iOS, Android, React Native and Flutter. The design argument is worth noting: most agent context teaches a capability loaded when a task needs it, whereas this defines constraints — what may never be done — so it belongs in context from the start. It's designed for Cursor, Claude, Copilot and similar agents.

**Key takeaways**
- Encode non-negotiable constraints (like accessibility) as always-loaded agent context, separate from task skills.
- A single normative file plus on-demand reference guides keeps context lean.
- Includes a React Native layer, useful for mobile projects.

**Importance** ★★★★☆ (4/5)
*A practical pattern for making agents produce accessible UI by default.*

**Read in full?** Read in full
*Review the core rules file before adding it to your agent configuration.*

*Found via Smashing Newsletter #564.*
