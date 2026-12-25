---
title: Problem builders
summary: Algebra terms and expressions, multiple-choice and number-answer problems, and x/y tables.
---
@@ ^
**`term(k, v)`** writes a coefficient and a variable the way a textbook does: `x` (not `1x`), `−x` (not `−1x`), `3x`.

@@ lin
**`lin(k, c, v)`**: a linear expression `kx + c` written properly: `3x + 5`, `3x − 5`, `−x`, or just the number when there's no x. The algebra lessons build every expression, answer and wrong choice with it.

@@ uniq
**`uniq(list)`** drops repeats.

@@ mc
**`mc(q, correct, distractors, hint, sol)`**: a multiple-choice problem. The right answer goes first, any wrong answer that happens to equal it is removed, repeats are dropped, at most 4 are kept, and then they're shuffled. That's why a generator can produce wrong answers freely (say, the result of forgetting to flip the inequality) without ever showing the right answer twice.

@@ num
**`num(q, a, hint, sol, tol)`**: a problem answered with a typed number. `a` is a number or an [[F]] fraction; `tol` is how far off an answer may be (for money and π).

@@ table
**`table(rows, heads)`**: a two-row table, x across the top and y underneath, as HTML.
