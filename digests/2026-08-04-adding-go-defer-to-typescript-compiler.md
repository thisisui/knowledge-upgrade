---
date: 2026-08-04
url: https://healeycodes.com/adding-defer-to-the-typescript-compiler
tags: [engineering]
rating: 2
---

## [Adding Go's defer to the TypeScript Compiler](https://healeycodes.com/adding-defer-to-the-typescript-compiler)

**Summary**
Andrew Healey forked the TypeScript compiler to add Go's defer: parser changes, checks that defer sits in a function body and wraps a call, and a transform that pushes cleanup callbacks onto a per-function stack and runs them in reverse in a finally block, capturing callee and arguments when reached and aggregating errors into an AggregateError. He concludes defer fits JavaScript poorly because throwing cleanups force policy choices, and points to TC39's using declarations instead.

**Key takeaways**
- defer can be emulated by collecting cleanups and running them in finally.
- Arguments are captured when defer is reached.
- Prefer the Explicit Resource Management 'using' proposal.

**Importance** ★★☆☆☆ (2/5)
*A fun compiler-hacking exercise with a sensible conclusion.*

**Read in full?** Summary is enough
*Read in full if you're curious about the TS compiler internals.*

*Found via JavaScript Weekly #797.*
