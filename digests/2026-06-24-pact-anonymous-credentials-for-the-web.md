---
date: 2026-06-24
url: https://hacks.mozilla.org/2026/06/pact-anonymous-credentials-for-the-web/
tags: [engineering, research]
rating: 3
---

## [PACT: Anonymous Credentials for the Web](https://hacks.mozilla.org/2026/06/pact-anonymous-credentials-for-the-web/)

**Summary**
Mozilla's Dennis Jackson argues that anti-abuse tools are breaking: AI bots now beat CAPTCHAs and browser privacy features remove the passive signals sites relied on, pushing sites towards invasive identification. Device-attestation schemes would hand control of web access to hardware and OS vendors. Mozilla proposes PACT (Private Access Control Tokens), an open design where sites accept scarcity signals — such as subscriptions or verified accounts — from many providers and rate-limit visitors without learning who they are. A site learns only whether a visitor is under its rate limit. It's still a sketch, headed for IETF and W3C drafts.

**Key takeaways**
- CAPTCHAs and passive signals are losing against AI bots.
- Device attestation centralises control of web access.
- PACT aims for privacy-preserving rate limiting that reveals one bit.

**Importance** ★★★☆☆ (3/5)
*Important context on where bot defence on the web may go.*

**Read in full?** Summary is enough
*Read in full for the protocol details.*

*Found via Frontend Focus #747.*
