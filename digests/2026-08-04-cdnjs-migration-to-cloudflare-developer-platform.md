---
date: 2026-08-04
url: https://blog.cloudflare.com/cdnjs-dev-platform-migration/
tags: [engineering]
rating: 2
---

## [cdnjs at 9 Billion Requests a Day: A Migration Story](https://blog.cloudflare.com/cdnjs-dev-platform-migration/)

**Summary**
Cloudflare moved cdnjs (about 9 billion requests a day) entirely onto its Developer Platform. The old pipeline spanned GCP Functions, a git-sync VM and a GitHub repo, with no shared trace, so partial failures went unnoticed for weeks. The new design uses R2 as the single source of truth, KV for metadata, and Workflows, Queues, Durable Objects and Containers for processing. Migration exposed subrequest and step limits, which Cloudflare raised for all users.

**Key takeaways**
- Fragmented pipelines hide failures; consolidate and trace.
- Pick one source of truth for published assets.
- Dogfooding at scale surfaces platform limits worth fixing.

**Importance** ★★☆☆☆ (2/5)
*An interesting architecture case study, though vendor-specific.*

**Read in full?** Summary is enough
*Mostly relevant if you use Cloudflare's platform.*

*Found via JavaScript Weekly #797.*
