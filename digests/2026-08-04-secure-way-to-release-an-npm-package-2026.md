---
date: 2026-08-04
url: https://evilmartians.com/chronicles/the-secure-way-to-release-an-npm-package
tags: [engineering, devex]
rating: 4
---

## [The Secure Way to Release an npm Package in 2026](https://evilmartians.com/chronicles/the-secure-way-to-release-an-npm-package)

**Summary**
Evil Martians lay out a release process that's hard to hijack amid frequent, automated npm supply-chain attacks. Use Trusted Publishing from a single GitHub Actions workflow so no npm token exists to steal (and you get provenance). Use Staged Publishing so CI prepares releases but a maintainer approves each with a hardware 2FA key. Also restrict tag creation, pin third-party actions to commit hashes, lint workflows with zizmor, keep the publish job free of dependencies, disable install scripts and enforce a dependency cooldown.

**Key takeaways**
- Remove stored tokens with Trusted Publishing.
- Require human 2FA approval for each release via Staged Publishing.
- Minimise what runs in the publish job and pin actions to hashes.

**Importance** ★★★★☆ (4/5)
*Essential hardening for anyone publishing npm packages.*

**Read in full?** Read in full
*Contains the exact workflow setup to copy.*

*Found via JavaScript Weekly #797.*
