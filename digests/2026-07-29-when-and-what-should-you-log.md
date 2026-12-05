---
date: 2026-07-29
url: https://blog.sentry.io/logging-best-practices/
tags: [engineering, devex]
rating: 3
---

## [When and What Should You Actually Log?](https://blog.sentry.io/logging-best-practices/)

**Summary**
Ben Coe (Sentry) recommends starting with a few targeted log lines when unsure — logs are a quick way to learn how software behaves in production and can be removed later. Log runtime decisions (e.g. feature-flag choices), intermediate steps in multi-stage processes, audit events (creates, updates, deletes) and context around failures that don't warrant an error report. Good logs are structured, enriched as a request progresses, use appropriate levels and link to trace IDs. Avoid logging every function call, sensitive data or large unstructured payloads.

**Key takeaways**
- Log decisions and outcomes, not every function call.
- Use structured key-value logs linked to traces.
- Never log PII, secrets or large blobs.

**Importance** ★★★☆☆ (3/5)
*Practical logging guidance for production apps.*

**Read in full?** Summary is enough
*The summary covers the rules.*

*Found via Frontend Focus #752.*
