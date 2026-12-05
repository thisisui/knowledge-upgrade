---
date: 2026-07-01
url: https://microlink.io/blog/webgl-without-a-gpu
tags: [engineering, tooling]
rating: 2
---

## [WebGL Without a GPU](https://microlink.io/blog/webgl-without-a-gpu)

**Summary**
Microlink's screenshot service runs headless Chrome on Linux servers with no graphics card, so WebGL pages must be rendered by a CPU emulator. Chrome passes WebGL to ANGLE, which chooses a backend; by default on GPU-less machines that's SwiftShader, which is correct but slow (about 24 seconds for a heavy 3D page). Kiko Beats switched ANGLE to the system's Mesa llvmpipe renderer with one flag, `--use-angle=gl`, cutting the time to about 6 seconds, because llvmpipe compiles shaders to native code and spreads work across all CPU cores. Making it work also required an X display, a Mesa build from source, and a CI check that every node stays on the fast path.

**Key takeaways**
- On GPU-less servers, `--use-angle=gl` (Mesa llvmpipe) can render WebGL ~4× faster than the default SwiftShader.
- Avoid `--disable-gpu` and `--in-process-gpu` — they silently force the slow path or break the GL surface.
- Without an X display, WebGL falls back to flat 2D; verify the renderer in CI.

**Importance** ★★☆☆☆ (2/5)
*Valuable if you run headless Chrome for screenshots or tests; niche otherwise.*

**Read in full?** Summary is enough
*Read the full post only if you need the display and Mesa setup details.*

*Found via Frontend Focus #748.*
