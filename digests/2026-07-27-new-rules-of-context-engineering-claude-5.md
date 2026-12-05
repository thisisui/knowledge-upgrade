---
date: 2026-07-27
url: https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/
tags: [ai, devex, must-read]
rating: 5
---

## [The New Rules of Context Engineering for Claude 5 Generation Models](https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/)

**Summary**
Thariq Shihipar explains that Anthropic removed over 80% of Claude Code's system prompt for Claude 5-generation models with no measurable loss on coding evals. They had been over-constraining Claude through the system prompt, CLAUDE.md files and skills, often with conflicting instructions (e.g. 'document as appropriate' vs 'DO NOT add comments') that the model had to reconcile. Rules once needed to avoid worst cases can now be replaced by the model's judgement and surrounding context, and more tools reduce reliance on CLAUDE.md as a knowledge source. The post contrasts old 'myths' with new practice, gives guidance for each context layer, recommends simplifying, and points to /doctor to right-size skills and CLAUDE.md files.

**Key takeaways**
- Newer models need far less instruction — remove rules and test with evals.
- Audit system prompt, CLAUDE.md and skills for conflicting guidance.
- Prefer judgement and context over rigid rules; simplify and measure.

**Importance** ★★★★★ (5/5)
*First-hand guidance on context engineering for the newest models.*

**Read in full?** Read in full
*Directly changes how you should write CLAUDE.md files, skills and prompts.*

*Found via Przeprogramowani (Opanuj.AI).*
