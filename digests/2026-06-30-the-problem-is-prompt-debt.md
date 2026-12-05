---
date: 2026-06-30
url: https://www.dbreunig.com/2026/06/22/the-problem-is-prompt-debt.html
tags: [ai, engineering, devex]
rating: 5
---

## [The Problem is Prompt Debt](https://www.dbreunig.com/2026/06/22/the-problem-is-prompt-debt.html)

**Summary**
Plain-English prompts make AI prototypes quick to build, but Drew Breunig argues they are a poor way to specify how a durable system should behave. "Prompt debt" builds up as each new error is patched with another instruction: iteration slows because fixes break earlier fixes, the prompt becomes unreadable to colleagues, and the whole thing gets locked to one model because the patches only work for that model's quirks. Repetition and all-caps warnings are a sign of "fighting the weights" — asking for behaviour the model was trained against — and even major vendors' system prompts show it. The remedy, borrowed from coding-agent practice, is to define behaviour with measurements (evals, metrics, typed specs) and let optimisers such as DSPy or GEPA generate the prompts.

**Key takeaways**
- Symptoms of prompt debt: slowing iteration, prompts nobody else can read, and being stuck on an old model because a new one breaks your fixes.
- Specify behaviour with evals and metrics, not prose; tests become what lets the model do more of the work.
- Once behaviour is measured, swapping or upgrading models takes hours instead of weeks — model deprecations become a chore, not a fire drill.

**Importance** ★★★★★ (5/5)
*Directly applicable to anyone maintaining system prompts, AGENTS.md files or skills: measure behaviour instead of piling on instructions.*

**Read in full?** Read in full
*The full post has the evidence (studies, examples from real system prompts) and links to the tools for prompt optimisation.*
