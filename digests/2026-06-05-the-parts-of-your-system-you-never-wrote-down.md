---
date: 2026-06-05
url: https://blog.murphytrueman.com/the-parts-of-your-system-you-never-wrote-down/
tags: [ai, design, engineering]
rating: 4
---

## [The Parts of Your System You Never Wrote Down](https://blog.murphytrueman.com/the-parts-of-your-system-you-never-wrote-down/)

**Summary**
Murphy Trueman points out that coding agents spend much of their time beyond the edge of what your design system documents — an unhandled prop, an undesigned state, an unnamed spacing value. An agent can't stop and ask; it fills the gap with the most common answer it knows, so your component quietly becomes the internet's average version. This isn't drift (conflicting documented answers); it's invented consistency nobody chose. A human designer guessing would ask or flag it, but an agent's guess looks exactly like the parts it got right. His example: a team focuses "Cancel" in destructive confirmation dialogs after seeing someone accidentally delete something — a decision never written down, so an agent will default to focusing "Confirm".

**Key takeaways**
- Undocumented decisions used to cost one Slack question; with agents they get silently re-decided on every run.
- Write down behaviour and the reasons behind it (e.g. default focus in destructive dialogs), not just visuals.
- Review agent output for "average internet defaults" filling gaps in your system.

**Importance** ★★★★☆ (4/5)
*Pairs well with his later "newest author is an agent" piece; directly relevant to agent-ready design systems.*

**Read in full?** Read in full
*Short and worth reading for the examples.*

*Found via Sidebar.io.*
