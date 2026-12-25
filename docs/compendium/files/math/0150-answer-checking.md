---
title: Checking answers
summary: Reading what was typed, deciding whether it's right, and the MathGen object.
---
The chapter [[checking-answers|Checking answers]] explains the rules, with a live example.

@@ ^
**`parseAns(s)`** reads what was typed on the keypad. The real minus sign becomes a hyphen and spaces go. Then it accepts exactly two forms:

- **A fraction** like `3/4` or `-7/2`: returns its value plus the top and bottom, so [[check]] can tell whether it was simplified. A zero denominator is refused.
- **A decimal or whole number**: `12`, `-3.5`, `.25`, `4.`

Anything else (`3/`, `1.2.3`, `--4`) returns `null`, which the lesson screen answers with "Type a number…" rather than marking wrong.

@@ val
**`val(a)`**: an answer's value, whether it's stored as a number or a fraction. **`show(a)`**: an answer for people: a number through [[n2s]], a multiple-choice answer as it is, a fraction stacked.

@@ check
**`check(p, input)`**:

- **Multiple choice**: right if the chosen text is exactly the answer.
- **Typed**: unreadable input gives `invalid`. Otherwise the typed value is compared with the answer within a tolerance: the problem's own `tol` (money, π), or practically zero.
- **A decimal for a fraction that never ends**: if the answer is a fraction like 2/3, whose decimal repeats forever, a typed decimal is accepted within 0.006, so 0.67 and 0.667 both count. The test is the denominator: with all its 2s and 5s divided out, anything left means the decimal repeats. A fraction that ends (5/8 = 0.625) must be typed exactly.
- **Not simplified**: 6/8 for 3/4 is accepted, with a note: "Correct! Simplified, that's ¾."

@@ MathGen
**`MathGen`** gathers the lessons and the helpers the screens use, under one name. [[core/0200-setup.js]] calls it `G`.

@@ "if (typeof module"
Lets Node load the lesson code for testing (`module` only exists there). In the browser nothing happens. See [Optimizations & corrections](#/issues).
