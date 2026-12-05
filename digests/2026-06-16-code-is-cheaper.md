---
date: 2026-06-16
url: https://htmx.org/essays/code-is-cheap/
tags: [ai, engineering]
rating: 4
---

## [Code Is Cheap(er)](https://htmx.org/essays/code-is-cheap/)

**Summary**
Carson Gross (htmx) accepts that AI has made code much cheaper to write and rejects the comforting line that "coding was never the problem" — it was part of it. The consequence is that understanding code is now more expensive: generated code arrives with nobody understanding it, and reading someone else's code is harder than writing your own. He rejects the "you don't read compiler output either" argument: compilers are deterministic, keep the source, and target a narrow domain; LLMs are none of these. LLMs can produce code faster than anyone can understand it — the Sorcerer's Apprentice trap. His advice is to use LLMs incrementally rather than accept huge changesets, except for mechanical refactors.

**Key takeaways**
- Cheap generation shifts the cost to understanding and review.
- Keep AI changes small enough that someone can actually understand them, especially when they add new behaviour.
- Large AI changesets are acceptable mainly for mechanical refactors.

**Importance** ★★★★☆ (4/5)
*A clear principle for keeping AI-assisted codebases understandable.*

**Read in full?** Read in full
*Short and well argued.*

*Found via JavaScript Weekly #790.*
