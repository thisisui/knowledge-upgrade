---
date: 2026-06-08
url: https://passo.uno/fine-tuning-docs-llm/
tags: [ai, research]
rating: 3
---

## [Fine-tuning an LLM to Write Docs Like It's 1995](https://passo.uno/fine-tuning-docs-llm/)

**Summary**
Technical writer Fabrizio Ferri-Benedetti fine-tuned a small local instruct model to write like a 1980s–90s Microsoft technical writer. He used 37+ million words of old Microsoft manuals from Bitsavers, cleaned them with scripts plus a cheap model classifying paragraphs as keep/drop (about $8), and split them into ~192,000 training examples of up to ~512 tokens with templated instructions. The fine-tuned models became convincing impersonators of that style and voice, while mostly keeping the ability to describe new concepts. Settings mattered: rank and number of epochs interact, and some combinations made hallucinations more frequent. Fine-tuning teaches form and style, but not what good documentation is.

**Key takeaways**
- Small local models can be fine-tuned cheaply to adopt a house writing style.
- Data cleaning and training settings (rank, epochs) strongly affect quality and hallucinations.
- Use such models for style review or drafting within style guides, not as replacements for writers.

**Importance** ★★★☆☆ (3/5)
*A practical, hands-on example of local fine-tuning.*

**Read in full?** Summary is enough
*Read the full post for the exact training setup.*

*Found via Przeprogramowani newsletter.*
