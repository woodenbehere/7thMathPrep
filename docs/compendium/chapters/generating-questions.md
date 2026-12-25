---
title: How questions are generated
summary: Every lesson makes its own problems: random numbers, built backwards so the answer comes out clean, with a hint and a worked solution.
shots: 390-light-8-lesson-problem
---
Each of the 52 lessons has a **generator**, `gen()`, that makes a brand-new problem every time it's called. There are no stored question banks to run out of or memorise (apart from a few small multiple-choice lists). This chapter explains how a generator works, using the lessons' own code.

## What a generator returns

Every generator returns the same shape, built by [[num]] or [[mc]]:

| Field | What it is |
|---|---|
| `q` | The question, as HTML (it can hold stacked fractions, a table or a dot plot) |
| `a` | The answer: a number, a fraction `{ n, d }`, or the text of the right choice |
| `type` | `num` (typed on the keypad) or `mc` (multiple choice) |
| `choices` | For `mc`: up to four, shuffled |
| `hint` | What 💡 Hint shows, and the "try again" message in practice |
| `sol` | The worked solution shown after answering |
| `tol` | How far off a typed answer may be (money, π); usually none |

## Random, but fair

Everything starts with [[R]]`(a, b)`, a whole number from `a` to `b` with every value equally likely, plus a few variations: [[RN]] never gives 0, [[RNX]] avoids a list of numbers (so there's no "1x"), [[pick]] chooses from a list, [[shuffle]] mixes one up.

```try
id: dice
title: Is R fair?
kind: logic
show: R, RN
inputs: 600 rolls = 600 | 6,000 rolls = 6000 | 60,000 rolls = 60000
ideas: Break it: change `Math.floor` to `Math.round` in R and see a 7 appear, with 1 and 7 each coming up half as often as the rest | Roll RN(-3, 3) instead and see 0 never appear
---
const count = {};
for (let i = 0; i < input; i++) { const r = R(1, 6); count[r] = (count[r] || 0) + 1; }
self.table(Object.entries(count).map(([face, n]) => [face, n, (n / input * 100).toFixed(1) + '%', '█'.repeat(Math.round(n / input * 120))]), ['Roll', 'Times', 'Share', '']);
```

## Working backwards

Random numbers alone make ugly problems: 5,713 ÷ 24 doesn't come out even, and a random percent of a random price is a long decimal. So most generators **pick the answer first** and build the question from it:

- **Long division** ([[curriculum/0030-g6-numbers.js|g6n2]]): pick the divisor and the answer, multiply them, ask for the division.
- **Two-step equations** ([[curriculum/0110-g7-expressions.js|g7e3]]): pick `x`, `p` and `q`, work out `r = px + q`, ask for `x`.
- **Mean** ([[curriculum/0070-g6-data.js|g6d1]]): pick the mean, pick all values but one near it, and make the last one whatever brings the total to exactly `mean × count`.
- **GCF** ([[curriculum/0030-g6-numbers.js|g6n4]]): pick the GCF and two numbers with nothing in common, and multiply.

Where the answer can't be picked first, the numbers are chosen from a **friendly family** instead: percent change uses an original that's a multiple of 20 and a change that's a multiple of 5%, which always gives a whole number. The [[seventh-grade-units|7th grade chapter]] tests that with the real generator.

## A worked solution with every problem

Because the generator knows how it built the problem, it can explain it. The solution for `3/4 ÷ 2/5` is written from the same numbers: "3/4 × 5/2 = 15/8". Fractions are kept simplified with [[F]] and drawn with [[fh]], which can also show the unsimplified step before the simplified answer.

## Multiple choice from likely mistakes

For algebra, the wrong choices are the answers a student gets from a typical slip: forgetting to multiply the second term, getting a sign wrong, forgetting to flip an inequality. [[mc]] removes any wrong answer that happens to equal the right one and shuffles the rest.

Try a few lessons' generators. Each press of a button (or any edit) makes fresh problems:

```try
id: generate
title: Eight fresh problems from one lesson
kind: rules
show: num, mc
inputs: Long division = 'g6n2' | Two-step equations = 'g7e3' | Inequalities = 'g7e5' | Percent change = 'g7c4' | Dividing fractions = 'g6n1'
ideas: Try `g7s3` (compound events) or `g6d1` (mean, median, mode, range) | Show the hints instead of the solutions: change `p.sol` to `p.hint`
---
// the lessons load the app's own table() helper, which takes over the name, so send the table to the page directly
const showTable = (rows, cols) => send({ t: 'table', cols, rows: rows.map(r => r.map(String)) });
const lesson = allLessons().find(l => l.id === input);
const text = h => h.replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '$1/$2').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const rows = [];
for (let i = 0; i < 8; i++) {
  const p = lesson.gen();
  rows.push([text(p.q), text(show(p.a)), text(p.sol)]);
}
print(lesson.t + ' (' + lesson.std + ')');
showTable(rows, ['Question', 'Answer', 'Solution']);
```
