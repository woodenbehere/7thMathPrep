---
title: The Facts menu
summary: Flash cards, Times Table Mastery, the Speed Round, the bonus drills, and the multiplication grid.
shots: 390-light-12-sample-progress
---
@@ ^
**`V.facts`**: tiles for Flash Cards, Times Table Mastery and the Speed Round (with the best score), then one tile per bonus drill from [[DRILLS]] (with its best score out of 20, once it's been played), then the multiplication grid with a count of strong facts.

@@ gridHTML
**`gridHTML()`**: the 13 × 13 multiplication grid as a CSS grid of 196 cells: a corner "×", the numbers 0–12 across the top and down the side, and each product coloured by its fact's box (`b0`–`b5`, from [[box]]), with the fact as a tooltip. Then the legend: New, Needs work, Learning, Getting there, Strong, Mastered. "New" takes its colour from `--b0`, which is pale grey in light mode and dark blue-grey in dark mode. The Progress screen shows the same grid.

The grid colours `7 × 8` and `8 × 7` separately, because they're separate facts to the engine. The live example in [[multiplication-practice|Multiplication practice]] draws it from sample data.
