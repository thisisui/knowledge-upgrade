---
date: 2026-06-29
url: https://parsiya.net/blog/llm-thonking/
tags: [ai, research, engineering]
rating: 3
---

## [Brain the Size of a Planet: Are LLMs Thonking too Hard?](https://parsiya.net/blog/llm-thonking/)

**Summary**
Parsia ran a large experiment on whether turning up an LLM's "reasoning effort" (how long it thinks before answering) helps it triage security bugs. He tested 26 combinations of Claude 4.6–4.8 and GPT-5.4/5.5 models, context sizes and effort levels against two known kernel vulnerabilities. Higher effort was usually better but not always: low effort was the worst for every model, yet GPT-5.5 on medium beat its own high and extra-high settings, and higher effort triggered more content filtering. The biggest lever was input size: models did far better when given just the relevant function rather than a whole file, though almost none could explain the full exploit chain. A "council" of four models voting on results worked surprisingly well.

**Key takeaways**
- Don't assume maximum reasoning effort is best — measure; medium can beat high and costs less.
- Give the model the smallest relevant unit (a single function) instead of whole files; context scoping mattered more than effort.
- Majority voting across several models (ideally an odd number) is an effective triage pattern; full automated diagnosis still needs a human.

**Importance** ★★★☆☆ (3/5)
*Useful evidence for tuning effort and context in AI pipelines, though the domain (security triage) is specialised.*

**Read in full?** Summary is enough
*The full post is long and data-heavy; the summary keeps the transferable lessons.*

*Found via Przeprogramowani newsletter ("Mocniej nie zawsze znaczy lepiej").*
