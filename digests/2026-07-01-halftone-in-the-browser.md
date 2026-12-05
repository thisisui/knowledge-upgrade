---
date: 2026-07-01
url: https://www.carmenansio.com/articles/halftone-in-the-browser/
tags: [design, engineering]
rating: 2
---

## [Halftone in the Browser](https://www.carmenansio.com/articles/halftone-in-the-browser/)

**Summary**
Print can't reproduce a smooth gradient; it prints dots whose size carries the tone — a halftone. Carmen Ansio, who used to do prepress work in Freehand MX, rebuilds a real halftone effect in the browser with canvas. For each cell of a grid she samples the image's brightness and maps it to a dot radius. She then separates the same concerns print forced on designers: screen frequency (dots per unit, which controls detail), the dot shape at each node (circle, hexagon, diamond, triangle — just a different drawing call), and the moiré patterns that appear when two grids overlap at different angles. Interactive demos let you change each parameter.

**Key takeaways**
- Halftone = grid + frequency + shape; luminance maps directly to dot radius.
- Keep those concerns separate in code so you can swap shapes without touching the grid or size formula.
- Overlapping grids produce moiré — a classic print artefact you can now explore interactively.

**Importance** ★★☆☆☆ (2/5)
*A charming creative-coding piece with a bit of print history.*

**Read in full?** Read in full
*The value is in the interactive demos.*

*Found via Sidebar.io.*
