---
date: 2026-06-30
url: https://www.vlt.io/blog/packument-size-limits
tags: [engineering, tooling]
rating: 3
---

## [Why Drizzle ORM Couldn't Publish New Releases on npm for a Month](https://www.vlt.io/blog/packument-size-limits)

**Summary**
In June 2026 the Drizzle ORM team could not publish new versions to npm for weeks. Evert Pot explains why: npm keeps a "packument" for every package — one document holding the metadata (manifest) of every version ever published — and it is capped at 100 MB because clients download it in full on fresh installs. Drizzle's manifests are unusually large (around 131 KB each, due to many ESM exports), and it had started auto-publishing snapshot builds from git commits, so it hit the cap after roughly 760 versions. Since npm no longer lets you delete versions after 72 hours, the only fix was asking npm support to remove old ones. The article shows how to check your own packument size and how to avoid the problem.

**Key takeaways**
- Check your package's packument size: `curl -s https://registry.npmjs.org/<pkg> | wc -c`.
- Don't publish every dev or snapshot build to the public registry; use a separate registry for those.
- Large `package.json` files (many exports) multiply the cost of every release, and every fresh install downloads them all.

**Importance** ★★★☆☆ (3/5)
*A little-known npm limit that matters if you publish packages often.*

**Read in full?** Summary is enough
*The summary covers the cause and the fixes.*

*Found via JavaScript Weekly #792.*
