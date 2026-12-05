---
date: 2026-06-10
url: https://mohkohn.co.uk/writing/html-first/
tags: [engineering, product]
rating: 4
---

## [How Building an HTML-First Site Doubled Our Users Overnight](https://mohkohn.co.uk/writing/html-first/)

**Summary**
A regulated utility company needed customers to apply online instead of through an expensive manual process, and faced heavy fines if satisfaction fell below its target. Two earlier attempts had failed; the latest, a React app, was pulled after three days of complaints — full of spinners and global state, inaccessible, and storing uploaded images in localStorage despite its 5 MB limit. The author rebuilt it HTML-first with Astro: JavaScript only in web components that progressively enhanced a site that worked without it. The principles were simple: it's a public service, so it must work on any device, on poor connections, and never lose data once entered. The result, as the title says: the company's online users doubled overnight.

**Key takeaways**
- For public or critical services, build pages that work without JavaScript and enhance progressively.
- Never risk losing user input; design forms for poor connections and old devices.
- Simpler, standards-based architecture can dramatically outperform a heavy SPA.

**Importance** ★★★★☆ (4/5)
*A compelling real-world case for progressive enhancement.*

**Read in full?** Read in full
*Short and persuasive, with a memorable anecdote about who uses public services.*

*Found via Frontend Focus #745.*
