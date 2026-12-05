---
date: 2026-07-22
url: https://piccalil.li/blog/use-cases-for-aria-expanded/
tags: [engineering, design]
rating: 3
---

## [Use Cases for aria-expanded](https://piccalil.li/blog/use-cases-for-aria-expanded/)

**Summary**
Steve Frenzel explains when aria-expanded is correct. He splits collapsible widgets into collapsible sections (disclosures, accordions) and collapsible interactive elements (navigation, menus, tree views, comboboxes), listing supporting ARIA roles and where native HTML — details/summary, dialog, select — can replace custom builds. Pop-up patterns such as modals, tabs and tooltips use other attributes like aria-haspopup or aria-modal instead. He warns that exclusive accordions can be user-hostile, nested interactive roles cause problems, and APG examples are illustrations, not production code — always test with assistive technology.

**Key takeaways**
- Prefer native elements like details/summary and select.
- Modals, tabs and tooltips don't use aria-expanded.
- Treat APG examples as illustrations and test with assistive tech.

**Importance** ★★★☆☆ (3/5)
*Clears up a commonly misused ARIA attribute.*

**Read in full?** Summary is enough
*Read in full as a reference when building widgets.*

*Found via Frontend Focus #751.*
