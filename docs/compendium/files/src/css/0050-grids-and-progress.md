---
title: Grids and progress
summary: The times-table tiles, the 13×13 multiplication grid and its colours, the stat boxes, achievements, and the table list.
---
@@ ^
**Times-table tiles**: a grid of white cards at least 88 px wide (so 3 across on a phone, more when unfolded), each with "×7" in 28 px and three marks for Learn, Practice and Master. A mastered table's tile (`m`) turns `--okbg` with a green border.

@@ ".mgrid {"
**The multiplication grid**: 14 columns (the header column plus 0–12), square cells, 10 px numbers. **`b0`–`b5`** are the six colours of a fact's box in [[facts/0300-fact-engine.js|the fact engine]]: `--b0` for never seen (pale grey, or dark blue-grey in dark mode, with softer numbers), then pink (needs work), light orange, yellow, light green, and solid green with white text (mastered). The four pastel colours are the same in both modes and always have navy numbers, so they read on either background. The legend draws a small square of each colour from a `--c` property set inline.

@@ ".stats {"
**Stat boxes** on the Progress screen: two columns of white boxes with a big 26 px number and a small grey label.

@@ ".ach {"
**Achievements**: a grid of small cards with a 30 px emoji, a bold name and its description. One not yet earned (`off`) is faded to 38% and turned grey.

@@ ".tlist {"
**The table list** on a times table's Learn tab: two columns of "7 × 8 = 56" in 22 px bold (the answers are coloured orange inline).
