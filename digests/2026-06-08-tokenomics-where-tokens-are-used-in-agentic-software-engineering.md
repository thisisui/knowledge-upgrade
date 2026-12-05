---
date: 2026-06-08
url: https://arxiv.org/abs/2601.14470
tags: [ai, research, engineering]
rating: 4
---

## [Tokenomics: Quantifying Where Tokens Are Used in Agentic Software Engineering](https://arxiv.org/abs/2601.14470)

**Summary**
Token use is the main cost of multi-agent coding systems, but it's poorly understood, which makes costs hard to predict. This preliminary study (Salim, Latendresse, Khatoonabadi, Shihab) analysed traces of 30 software tasks run through the ChatDev multi-agent framework with a GPT-5 reasoning model, mapping its phases to six development stages: design, coding, code completion, code review, testing and documentation. The iterative code-review stage consumed the most — on average 59.4% of tokens — and input tokens made up the largest share (53.9%), suggesting agents spend a lot re-sending context to each other. The main cost isn't writing the first version of the code; it's automated refinement and verification.

**Key takeaways**
- In agentic coding, review and verification loops, not initial generation, dominate token spend.
- High input-token share points to inefficient context passing between agents; trimming shared context saves money.
- Measure token use per stage to forecast costs and find waste.

**Importance** ★★★★☆ (4/5)
*Useful data for anyone designing or budgeting agent loops.*

**Read in full?** Summary is enough
*It's a short preliminary paper; the summary covers the findings.*

*Found via Przeprogramowani newsletter ("Tokenomia AI w programowaniu").*
