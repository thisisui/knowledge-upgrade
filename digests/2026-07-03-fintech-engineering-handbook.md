---
date: 2026-07-03
url: https://w.pitula.me/fintech-engineering-handbook/
tags: [engineering]
rating: 4
---

## [Fintech Engineering Handbook](https://w.pitula.me/fintech-engineering-handbook/)

**Summary**
Voytek Pitula's handbook (about 11,000 words) collects the patterns used to build software where money is the main concern. Everything follows from three principles: no invented data (money can't appear from nowhere, so no duplicates or arbitrary balance changes — enforced with idempotency, deduplication and reconciliation), no lost data (track and persist everything, with full precision, at-least-once delivery, event sourcing, audit trails and immutability), and no trust (verify webhooks, cross-check sources, fail loudly when assumptions break). It starts with how to represent money — floats are almost never acceptable; use arbitrary-precision types or integer minor units — and moves through moving, recording and reconciling money.

**Key takeaways**
- Never use floating-point for money; choose arbitrary precision or integer minor units and decide explicitly where rounding happens.
- Make every money operation idempotent and deduplicated, and reconcile against external sources.
- Keep immutable audit trails and treat every external provider (and internal component) as untrusted.

**Importance** ★★★★☆ (4/5)
*A compact reference for anyone touching payments, balances or billing code.*

**Read in full?** Read in full
*It is designed as a reference to dip into when facing a specific problem.*

*Found via Sidebar.io.*
