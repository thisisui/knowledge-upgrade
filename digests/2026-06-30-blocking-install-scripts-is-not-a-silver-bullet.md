---
date: 2026-06-30
url: https://nodesource.com/blog/npm-v12-install-scripts-not-a-silver-bullet
tags: [engineering, devex]
rating: 4
---

## [Blocking Install Scripts Is Not a Silver Bullet](https://nodesource.com/blog/npm-v12-install-scripts-not-a-silver-bullet)

**Summary**
npm v12 changes several risky defaults to "explicitly opt in": dependencies' install scripts no longer run unless you approve them (including the implicit `node-gyp` rebuild), and git and remote-URL dependencies are refused unless allowed. Ulises Gascon, a Node.js security engineer, welcomes this — lifecycle scripts were the favourite vector in the past year's supply-chain attacks, such as the chalk/debug compromise — but warns it only closes one door. Once code can't run at install time, malicious packages simply run their payload when the code is first loaded. The layer that actually limits what code can do is the Node.js permission model and broader sandboxing, on developer machines and in CI.

**Key takeaways**
- Review pending scripts with `npm approve-scripts --allow-scripts-pending`, approve only what you trust, and commit the allowlist in `package.json`.
- Expect attacks to move from install time to load time; blocking scripts is necessary but not sufficient.
- Use the Node.js permission model and sandboxing to limit filesystem, network and process access in dev and CI.

**Importance** ★★★★☆ (4/5)
*Practical security guidance for the npm v12 transition that applies to every JS project.*

**Read in full?** Read in full
*The full post details recent attacks and how to configure permissions.*

*Found via JavaScript Weekly #792.*
