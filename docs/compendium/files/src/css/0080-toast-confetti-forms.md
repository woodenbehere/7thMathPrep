---
title: Toasts, confetti, inputs and helpers
summary: The toast that slides down, the falling confetti, text inputs, the settings switch row, the home hero card, and the wide-screen rule.
---
@@ ^
**The toast** waits 120 px above the top edge of the screen (moved up with `transform`), in the button colour with white bold text. Adding `show` moves it to its place with a 0.3 s transition, so it slides down; removing it slides it back up. It sits above everything (`z-index: 20`).

@@ ".confetti {"
**Confetti**: a layer over the whole screen that ignores taps. Each emoji starts just above the top and runs the `fall` animation: down past the bottom (110% of the screen height) while turning one and a half times, over 1.8 s, speeding up as it goes (`ease-in`).

@@ "input.txt {"
**Text inputs** (the name boxes, on the card colour), the **settings switch row** (label on the left, On/Off chip on the right), and `center`.

@@ ".hero {"
**The hero card** at the top of the home screen: a diagonal gradient from the button colour to a lighter navy (`--hero2`), with white text and pale blue secondary text, in both modes. `big-num` is the 44 px score on end-of-session cards.

@@ "@media (min-width: 600px)"
On screens at least 600 px wide, the flash card's question grows to 64 px.
