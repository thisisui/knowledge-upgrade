---
date: 2026-07-02
url: https://karlkoch.me/writing/on-the-semantic-web/
tags: [engineering, design]
rating: 3
---

## [On the Semantic Web](https://karlkoch.me/writing/on-the-semantic-web/)

**Summary**
Karl Koch argues for starting from native HTML elements and styling them, rather than building lookalikes. A `div` styled as a button needs a role, `tabIndex`, keyboard handlers for Enter and Space, a disabled state and more — and still won't submit forms or behave like a platform button. A real `<button>` gets all of that for free and can be styled just as freely. The same applies to disclosure widgets: many accordions written with React state could simply be `<details>` and `<summary>`, which are keyboard-accessible and expose their open state. Custom state is justified only when you need behaviour the native element can't provide.

**Key takeaways**
- Native elements bring focus, keyboard support, roles, disabled states and form behaviour before any styling.
- A fake button that works in a mouse-only demo often breaks for keyboard and screen-reader users.
- Reach for `<details>`/`<summary>` for simple disclosures; own the state only for complex coordination or animation.

**Importance** ★★★☆☆ (3/5)
*A clear reminder, with examples, of why semantic HTML saves work and improves accessibility.*

**Read in full?** Summary is enough
*The full post has an interactive comparison of the three button versions.*

*Found via Sidebar.io.*
