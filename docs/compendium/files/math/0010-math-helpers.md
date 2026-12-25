---
title: Math helpers
summary: Random whole numbers, picking and shuffling, GCD and LCM, rounding, the real minus sign, fractions, money and halves.
---
The small tools every lesson's generator is built from. The chapter [[generating-questions|How questions are generated]] shows them at work.

@@ ^
**`R(a, b)`**: a random whole number from `a` to `b`, both included. `Math.random()` gives a number from 0 up to (not including) 1; multiplying by the count of possible values and rounding down picks one of them evenly.

@@ RN
**`RN(a, b)`**: the same, but never 0. It simply tries again until it gets a non-zero number. Used wherever a 0 would make a problem silly or impossible (dividing by it, or "−0").

@@ RNX
**`RNX(a, b, ex)`**: never any of the numbers in `ex`. `RNX(-9, 9, [0, 1])` gives a coefficient that isn't 0 or 1, so "1x" never appears in an equation.

@@ pick
**`pick(list)`**: one item at random. **`shuffle(list)`** returns a shuffled copy (the original is left alone) using the Fisher–Yates method: walk from the end, swapping each item with a random one at or before it, which makes every order equally likely.

@@ gcd
**`gcd(a, b)`**: the greatest common divisor, by Euclid's method: keep replacing the pair with (smaller, remainder) until the remainder is 0. Signs are dropped first. **`lcm(a, b)`** is `a ÷ gcd × b` (dividing first keeps the numbers small).

**`r2(x)`** rounds to 2 decimal places, for money. The tiny `Number.EPSILON` nudge stops a value like 1.005, stored as 1.00499999…, from rounding down.

@@ M
**`M`** is the real minus sign "−" (U+2212), which is wider than the hyphen "-" and lines up with "+". **`n2s(x)`** writes a number for people: rounded to 6 places to hide float noise (0.1 + 0.2 shows as 0.3, not 0.30000000000000004), with the real minus sign. **`P(x)`** puts a negative number in brackets, for "5 − (−3)".

@@ F
**`F(n, d)`**: a fraction as `{ n, d }`, always simplified (divided by the GCD) and with the sign on the top. Every fraction answer goes through it, so 6/8 is stored as 3/4.

@@ fh
**`fh(n, d)`**: a fraction as HTML, drawn stacked by the `.fr` style in [[src/css/0040-lessons.css]]. A denominator of 1 shows as a whole number; a negative fraction gets its minus sign in front, outside the stack. It doesn't simplify, so a lesson can show the unsimplified step (10/12) and then the simplified one.

**`fa(f)`** draws an `F` fraction; **`fP(n, d)`** puts a negative fraction in brackets; **`money(x)`** writes `$4.50`.

@@ half
**`half(h)`**: a number of halves as a mixed number, for box edges: 5 → "2½", 1 → "½", 6 → "3".
