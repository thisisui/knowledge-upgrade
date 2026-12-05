---
date: 2026-07-22
url: https://evilmartians.com/chronicles/which-ai-actually-reads-your-site-two-months-of-llm-traffic-measured
tags: [ai, engineering]
rating: 4
---

## [Which AI Actually Reads Your Site? Two Months of LLM Traffic Measured](https://evilmartians.com/chronicles/which-ai-actually-reads-your-site-two-months-of-llm-traffic-measured)

**Summary**
Evil Martians measured two months of server-side requests from AI agents fetching pages for users (excluding training and indexing crawlers). Agent fetches reached roughly three for every four human pageviews. Coding agents and chat assistants behave very differently: Claude Code requested Markdown 88% of the time, while ChatGPT's fetcher read almost only HTML. Only Claude Code regularly read llms.txt, and a hidden 'hint for AI' drew no attributable fetches. Their conclusion: standards-based content negotiation is the most durable technique, and agent traffic shifts fast, so keep measuring your own logs.

**Key takeaways**
- Serve Markdown to agents that ask for it via content negotiation.
- llms.txt and hidden AI hints showed little measurable use.
- Separate agent fetchers from crawlers and keep measuring.

**Importance** ★★★★☆ (4/5)
*Real data on making sites usable by AI agents.*

**Read in full?** Read in full
*The breakdown by agent is useful for planning agent-friendly content.*

*Found via Frontend Focus #751.*
