---
title: Buttons, tiles, bars and chips
summary: The four button styles, the tappable tiles, progress bars and the on/off chips.
---
@@ ^
**Buttons** are bold, rounded, navy by default (`--btnbg`, a lighter navy in dark mode), with a darker 3-pixel "ledge" (`--btnledge`) drawn as a shadow underneath. When pressed (`:active`) the button moves down 2 px and the ledge shrinks to 1 px, so it looks pushed in. The variants: **alt** (orange, the main action on most screens), **teal**, **ghost** (white with a border), **block** (full width) and a faded look when disabled.

@@ ".tile {"
**Tiles** are the cards you tap on the home, facts and lessons screens: an icon in a 48 px pale square (`--soft`), the bold title and a grey line under it, and a › on the right.

@@ ".bar {"
**Progress bars**: a pale 10 px track (`--soft`) with a rounded fill that slides to its new width over 0.3 s. The fill runs from teal to green, or from light orange to orange with the `orange` class (used for today's facts and session progress).

@@ ".chips {"
**Chips**: the small rounded buttons in flash card setup and settings. They wrap onto new lines, and an `on` chip is filled with the button colour and white text.
