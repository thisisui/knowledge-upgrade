---
date: 2026-08-04
url: https://blog.gaborkoos.com/posts/2026-08-03-Your-JSON-Is-Lying-to-You/
tags: [engineering]
rating: 3
---

## [Your JSON Is Lying to You](https://blog.gaborkoos.com/posts/2026-08-03-Your-JSON-Is-Lying-to-You/)

**Summary**
Gabor Koos details how JSON.stringify and JSON.parse quietly change data: large integers lose precision, undefined properties vanish, dates become strings, NaN becomes null, and class instances, Maps, Sets and circular references fare worse. Key order isn't reliable across languages, and revivers can't recover types unless the producer tags them. He recommends an explicit wire format, validating after parsing, capping untrusted payload size and testing the receiving side.

**Key takeaways**
- Send big IDs as strings; JS numbers lose precision.
- Build explicit transport objects instead of serialising domain objects.
- JSON.parse checks syntax only — validate against a schema.

**Importance** ★★★☆☆ (3/5)
*A thorough reference on a silent source of bugs.*

**Read in full?** Summary is enough
*Long; skim the section relevant to your bug.*

*Found via JavaScript Weekly #797.*
