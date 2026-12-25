---
title: The 6th grade review
summary: Five units and 20 lessons that review 6th grade before 7th grade builds on it.
---
7th grade math leans hard on 6th: dividing fractions, ratios, one-step equations, area, mean and median. So the first five units review them. They come first in every list. The home screen's "Up next" follows the unit the student opened last, so a class can start in a 7th grade unit and still be pointed at its next lesson.

!shot 390-light-13-sample-lessons | The Lessons tab, 6th grade review first

## The units

| Unit | Lessons | Standards | File |
|---|---|---|---|
| 🔢 Numbers & Operations | Dividing fractions · Multi-digit division · Decimal operations · GCF and LCM · Integers & absolute value | 6.NS.1–7| [[curriculum/0030-g6-numbers.js]] |
| ⚖️ Ratios & Rates | Equivalent ratios · Unit rates · Intro to percent · Converting units | 6.RP.1–3| [[curriculum/0040-g6-ratios.js]] |
| 🧮 Expressions & Equations | Exponents & order of operations · Evaluating expressions · One-step equations · Independent & dependent variables | 6.EE.1–9| [[curriculum/0050-g6-expressions.js]] |
| 📐 Geometry | Area · Volume with fraction edges · Surface area · The coordinate plane | 6.G.1–4, 6.NS.8| [[curriculum/0060-g6-geometry.js]] |
| 📊 Data & Statistics | Mean, median, mode, range · IQR and MAD · Statistical questions & dot plots | 6.SP.1–5| [[curriculum/0070-g6-data.js]] |

The standards are written in the 2016 Louisiana Student Standards' numbering (6.NS.1 and so on). The state has revised its standards, grouping the same topics under new domain names; the topics in these lessons are the same either way.

## Each lesson

A lesson has three tabs. **Learn** is short: the rule in an orange box, then one or two worked examples in teal boxes, using the same fraction drawing as the problems. **Practice** is 10 generated problems with hints and second tries. **Check** is 5, one try each, 4 to pass. Passing unlocks the next lesson in the unit; [[practice-checks-review|Practice, checks and review]] has the details.

## How the review keeps numbers friendly

6th grade problems should come out clean: no remainders in long division, no negative answers, means that are whole numbers. Each generator arranges that:

| Lesson | How |
|---|---|
| Long division | The answer is picked first and multiplied by the divisor |
| Decimals | Built from whole numbers of tenths and hundredths, so `0.1 + 0.2` is exactly 0.3 |
| GCF | Two numbers with nothing in common, each multiplied by the GCF |
| Percent of a number | The number is a multiple of `100 ÷ gcd(p, 100)`, the smallest that makes p% of it whole |
| Order of operations | A subtraction never takes away more than what's before it; divisions are exact |
| One-step equations | `x − a = b` always has `x ≥ a` |
| Volume | Edges in halves, so the volume is in quarters and its decimal ends |
| Mean | The last value is chosen to make the total exactly right (below) |
| MAD | Values in pairs around the mean: `m ± a`, `m ± b`, so the MAD is `(a + b) ÷ 2` |
| Dot-plot mode | Redrawn until one stack is tallest on its own |

Here is the mean lesson's generator, run twelve times. Every mean comes out whole:

```try
id: mean
title: Why every mean comes out whole
kind: logic
inputs: 12 problems = 12 | 200 problems = 200
ideas: Look at the generator in curriculum/0070-g6-data.js: the line `const last = m * n - …` is the whole trick | Change the input to 2000 and check the last line still says every one was whole
---
// the lessons load the app's own table() helper, which takes over the name, so send the table to the page directly
const showTable = (rows, cols) => send({ t: 'table', cols, rows: rows.map(r => r.map(String)) });
let rows = [], whole = 0, made = 0;
while (made < input) {
  const p = allLessons().find(l => l.id === 'g6d1').gen();
  if (!/mean/.test(p.q)) continue; // this lesson also makes median, mode and range problems
  made++;
  const data = p.q.replace(/<[^>]+>/g, '').split(':')[1].split(',').map(Number);
  const sum = data.reduce((a, b) => a + b, 0);
  if (Number.isInteger(sum / data.length)) whole++;
  if (rows.length < 12) rows.push([data.join(', '), sum, data.length, sum / data.length]);
}
showTable(rows, ['Data', 'Sum', 'Count', 'Mean']);
print(`${whole} of ${made} means were whole numbers.`);
```

And the GCF and LCM lesson rests on two tiny functions. The LCM is found from the GCF: `a × b ÷ gcd`.

```try
id: gcf-lcm
title: GCF and LCM side by side
kind: rules
show: gcd, lcm
ideas: Add a pair with nothing in common, like [8, 15], and see the GCF is 1 and the LCM is the product | Check that gcd × lcm always equals a × b
---
const pairs = [[18, 24], [12, 30], [8, 15], [21, 14], [36, 48], [7, 9]];
self.table(pairs.map(([a, b]) => [a, b, gcd(a, b), lcm(a, b), gcd(a, b) * lcm(a, b) === a * b ? 'yes' : 'no']), ['a', 'b', 'GCF', 'LCM', 'GCF × LCM = a × b?']);
```
