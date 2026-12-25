---
title: Checking answers
summary: How a typed answer is read and marked: fractions, decimals, unsimplified answers, money and π.
shots: 390-light-8-lesson-problem
---
Every lesson answer is typed on the app's own keypad ([[ui/0610-keypad.js]]) or chosen from a list, then marked by [[check]].

## What can be typed

The keypad's rules keep what's typed sensible: the − key toggles a minus sign at the front, "." appears once per number (and "0." if nothing's typed yet), "/" only after a digit and only once. [[parseAns]] then accepts two forms:

| Typed | Read as |
|---|---|
| `12`, `−3.5`, `.25`, `4.` | a number |
| `3/4`, `−7/2` | a fraction |
| `3/`, `1/0`, `−` | not an answer: "Type a number…" |

## How it's marked

| The answer is… | Accepted |
|---|---|
| a whole number or decimal | the same value (within a hair, for float noise) |
| money | within the problem's tolerance, 0.5¢ to 1.1¢, so rounding a half cent either way is fine |
| from π | within 0.3% (at least 0.02), so 3.14 and the calculator's π both work |
| a fraction | any equal fraction, **with a note** if it isn't simplified: "Correct! Simplified, that's ¾." |
| a fraction whose decimal ends (5/8) | its exact decimal, 0.625 |
| a fraction whose decimal repeats (2/3) | a decimal within 0.006: 0.67 or 0.667, but not 0.6 |
| a multiple-choice answer | exactly that choice |

The "repeats or ends" test is the 7th grade rule: simplify, divide the denominator by 2 and 5 as often as possible, and if anything other than 1 is left, the decimal repeats.

```try
id: check
title: What counts as right
kind: rules
show: parseAns, check
ideas: Insist on simplified fractions: in check, change `if (ok && u.frac && gcd(u.n, u.d) > 1) note = …` to `if (ok && u.frac && gcd(u.n, u.d) > 1) return { ok: false };` | Tighten the repeating-decimal allowance: change `0.006` to `0.0006` and see 0.67 rejected
---
const p34 = { type: 'num', a: F(3, 4) }, p23 = { type: 'num', a: F(2, 3) };
const pay = { type: 'num', a: 12.35, tol: 0.011 }, pi = { type: 'num', a: 31.4, tol: 0.0942 };
const text = h => h.replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '$1/$2');
const rows = [];
for (const [p, label, tries] of [[p34, '3/4', ['3/4', '6/8', '0.75', '.75', '0.7', '3/']], [p23, '2/3', ['2/3', '4/6', '0.67', '0.667', '0.6']], [pay, '$12.35', ['12.35', '12.349', '12.36', '12.4']], [pi, 'C = π × 10 = 31.4', ['31.4', '31.42', '31.5']]])
  for (const t of tries) {
    const r = check(p, t);
    rows.push([label, t, r.invalid ? 'not a number' : r.ok ? '✓ right' : '✗ wrong', text(r.note || '')]);
  }
self.table(rows, ['Answer', 'Typed', 'Marked', 'Note']);
```

## When it's wrong

In **practice**, the first wrong answer gets "Not quite — try again" and the hint; the second shows the answer and the worked solution. In a **check** or **Mixed Review** there's one try and no hints. [[submitP]] handles all three; the [[practice-checks-review|next chapter]] compares them.
