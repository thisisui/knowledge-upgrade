---
date: 2026-08-04
url: https://agustinbarrientos.com/writing/senior-eye/accessible-modal-dialog
tags: [engineering, design]
rating: 4
---

## [Building an Accessible Modal Dialog on the Native <dialog>](https://agustinbarrientos.com/writing/senior-eye/accessible-modal-dialog)

**Summary**
Agustin Barrientos walks through building a production-quality accessible modal, noting where focus handling, keyboard and screen-reader support usually fall apart — and why you shouldn't just let AI generate it. Steps: start from the native dialog element, not a div; wrap it in a documented web component (Lit, TypeScript); report how it closed; label it and place focus deliberately; decide how it closes; leave scroll locking to the app; animate with a three-state model; then assemble it. He lists common failure modes and what separates senior from junior work on such components.

**Key takeaways**
- Build on <dialog> for built-in focus trapping and semantics.
- Label the dialog and choose initial focus intentionally.
- Handle closing, scroll policy and animation states explicitly.

**Importance** ★★★★☆ (4/5)
*A thorough, senior-level guide to a component everyone gets wrong.*

**Read in full?** Read in full
*Step-by-step code and failure modes are valuable.*

*Found via Smashing Newsletter #570.*
