---
date: 2026-06-08
url: https://www.0xkato.xyz/how-llms-actually-work/
tags: [ai, research]
rating: 4
---

## [How LLMs Actually Work](https://www.0xkato.xyz/how-llms-actually-work/)

**Summary**
A clear, math-light walkthrough of what happens inside a modern transformer-based LLM between your prompt and its answer. It follows the path step by step: tokenization (text becomes integer IDs), embeddings (IDs gain meaning), positional encoding (word order), attention and multi-head attention (tokens sharing information and tracking many kinds of relationships), the feed-forward network (where much of the learned knowledge lives), the residual stream and layer normalisation (what makes deep stacks trainable), and next-token prediction and the generation loop. It ends by separating what's broadly shared across models (the architecture) from what differs (training data, scale, configuration, post-training), so you can read model cards and papers.

**Key takeaways**
- Most modern LLMs share the same transformer skeleton; differences come from data, scale and post-training.
- Attention is how tokens exchange information; feed-forward layers hold much of the stored knowledge.
- The model only ever predicts the next token, looped to generate text.

**Importance** ★★★★☆ (4/5)
*A good foundation for understanding model behaviour when configuring AI tools.*

**Read in full?** Read in full
*The step-by-step explainers are the value; ~26 minutes.*

*Found via Przeprogramowani newsletter.*
