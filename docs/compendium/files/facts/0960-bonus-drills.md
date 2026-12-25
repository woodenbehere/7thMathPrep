---
title: Bonus drills
summary: Perfect squares, fraction/decimal/percent conversions, and integer sign rules, 20 at a time.
---
@@ ^
**`FDP`**: the 18 fractions in the conversion drill: halves, quarters, fifths, tenths, eighths, and 1/20, 3/20 and 1/25. All have decimals that end, so every answer can be typed exactly.

@@ DRILLS
**`DRILLS`**, three drills, each with an icon, title, description, keypad keys and a generator:

- **Perfect Squares**: `n²` for `n` from 0 to 15.
- **Fractions · Decimals · Percents**: one of the fractions as a percent, the fraction as a decimal, the percent as a decimal, or the decimal as a percent. The keypad gets a "." key. Questions with a stacked fraction are long as HTML, so the card shows them in its smaller, wrapping style.
- **Integer Sign Rules**: `a + b`, `a − b`, `a × b` or `a·b ÷ b` with `a` and `b` from −12 to 12 (negatives in brackets). The keypad gets a "−" key. A 0 is swapped for −5 or 4, so those two numbers come up a little more often than the rest.

@@ "V.drill = () => {"
**`V.drill`**: 20 cards from the drill's generator, and the best score kept. Drill cards have no fact key, so they're not recorded in the fact engine, and they don't count toward the daily goal; see [Optimizations & corrections](#/issues).
