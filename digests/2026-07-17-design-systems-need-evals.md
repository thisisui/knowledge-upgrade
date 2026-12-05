---
date: 2026-07-17
url: https://blog.murphytrueman.com/design-systems-need-evals/
tags: [ai, design, engineering, must-read]
rating: 5
---

## [Design Systems Need Evals](https://blog.murphytrueman.com/design-systems-need-evals/)

**Summary**
Murphy Trueman argues that once agents generate UI against your design system — guided by Figma Code Connect via MCP, AGENTS.md and token and component files — you're running a model you don't control against rules you wrote, and you can't know it's following them without evals. A design-system eval is a list of jobs you'd expect an agent to handle (e.g. an onboarding step, a delete confirmation), each written as a prompt with checks on the result: mechanical assertions (right components, tokens, accessibility) and judgement-based ones. It must run as a suite, repeatedly, because models update and rules drift. Your next design-system user is an agent; it doesn't need the system to be perfect, just honest.

**Key takeaways**
- Write evals as realistic agent tasks with checks on the output.
- Combine mechanical checks with judgement-based grading.
- Re-run the suite continuously — models and rules both change.

**Importance** ★★★★★ (5/5)
*Brings eval discipline to design systems used by coding agents.*

**Read in full?** Read in full
*A concrete template for evaluating agent output against your rules.*

*Found via Sidebar.io.*
