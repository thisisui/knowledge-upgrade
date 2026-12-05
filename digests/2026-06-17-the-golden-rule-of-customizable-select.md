---
date: 2026-06-17
url: https://webkit.org/blog/18117/the-golden-rule-of-customizable-select/
tags: [engineering, design]
rating: 3
---

## [The Golden Rule of Customizable Select](https://webkit.org/blog/18117/the-golden-rule-of-customizable-select/)

**Summary**
Customizable select is coming to Safari 27, letting developers fully style `<select>` — arrows, option layouts, swatches, icons — while keeping built-in keyboard support and accessibility. WebKit's one essential rule: always give each option text content or accessible text attributes. Options showing only an icon or visual create three problems at once: the menu is harder for everyone to use (an unexplained hummingbird icon has no fallback, and the closed select shows only the icon), it's unusable with assistive technology, and it breaks completely in browsers that don't yet support customizable select. With text labels, icons stay but every option is unambiguous and the control progressively enhances.

**Key takeaways**
- Never ship icon-only `<option>`s; include visible text or an accessible label.
- Text keeps the closed select readable and the menu scannable.
- Text also makes the control work in browsers without customizable select support.

**Importance** ★★★☆☆ (3/5)
*A simple rule to follow as you adopt styled selects.*

**Read in full?** Summary is enough
*The summary covers the rule and why it matters.*

*Found via Frontend Focus #746.*
