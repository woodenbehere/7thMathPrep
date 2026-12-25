---
title: Multiplication practice
summary: Times Table Mastery's Learn, Practice and Master steps, the Speed Round, and the 13 × 13 grid that shows it all.
---
Multiplication gets more attention than anything else in the app, because so much of 7th grade (fractions, proportions, percents, area) rests on it.

## Three steps per table

!shot 390-light-15-sample-tables | Nine tables mastered, ×12 not started

[[facts/0940-times-tables.js]] gives each table, ×0 to ×12, three steps:

| Step | What happens | To pass |
|---|---|---|
| 📖 **Learn** | The table's tip and the whole table, `n × 0` to `n × 12` | Tap "I studied it" |
| ✏️ **Practice** | All 13 facts in random order, no clock, 💡 hints | 12 of 13 right |
| 🏁 **Master** | 20 random facts from the table against a 60-second clock | 18 of 20, in time |

The steps aren't locked: a student can try Master first. Mastering a table also marks it learned and practised, and pushes all 26 of its facts (`n × k` and `k × n`) to box 4 at least, so they show as strong on the grid at once.

## Tips and hints

!shot 390-light-6-table-learn | The × 7 table's Learn tab

Each table has a tip in [[TIPS]]. Most are strategies built on an easier table: 4 is double-double, 6 is 5 plus one more group, 8 is doubling three times, 9 is 10 minus one group, 12 is 10 plus 2. In Practice, the 💡 Hint counts up in steps of the table, stopping one short of the answer:

```try
id: skip-count
title: The skip-counting hints
kind: rules
show: tableFact
inputs: × 7 = 7 | × 9 = 9 | × 12 = 12
ideas: Make the hint give the answer away: change `k - 1` to `k` | Stop the factors being swapped: change `Math.random() < 0.5` to `false` and see the questions keep the table's number first
---
const rows = [];
for (let k = 0; k <= 12; k++) {
  const f = tableFact(input, k);
  rows.push([f.q, f.ans, f.hint]);
}
self.table(rows, ['Question', 'Answer', 'Hint']);
```

Half the cards swap the factors (`k × n`), so both orders are practised.

## The Speed Round

60 seconds, every multiplication fact, as many as possible ([[facts/0950-speed-round.js]]). Cards are still chosen by [[pickFact]], so weak facts turn up even here, and every answer moves its fact between boxes. The best score is kept, and 30 earns the ⚡ Lightning achievement.

## The grid

[[gridHTML]] colours all 169 products by box, on the Facts tab and the Progress screen. This draws the same grid from a made-up student who has mastered the 0–6, 10 and 11 tables and is working on the rest:

```try
id: grid
title: The multiplication grid
kind: art
show: box
inputs: First week = 0 | Three weeks in = 1 | Ready for the test = 2
ideas: Colour only 7 × 8 as mastered: set `S.facts['mul:7:8'] = { b: 5 }` before drawing | Make the cells bigger: change `const c = 22` to `30`
---
S = { facts: {} };
for (let a = 0; a <= 12; a++)
  for (let b = 0; b <= 12; b++) {
    const easy = a <= 6 || b <= 6 || a === 10 || b === 10 || a === 11 || b === 11;
    const n = [[2, 1, 0], [5, 3, 2], [5, 5, 4]][input][easy ? 0 : (a * b) % 3];
    if (n) S.facts[`mul:${a}:${b}`] = { b: n };
  }
const c = 22, cells = [];
for (let i = 0; i <= 12; i++) {
  cells.push(`<text x="${(i + 1.5) * c}" y="${c * 0.6}" class="muted" text-anchor="middle">${i}</text>`);
  cells.push(`<text x="${c * 0.5}" y="${(i + 1.6) * c}" class="muted" text-anchor="middle">${i}</text>`);
}
let strong = 0;
for (let a = 0; a <= 12; a++)
  for (let b = 0; b <= 12; b++) {
    const k = box(`mul:${a}:${b}`);
    if (k >= 4) strong++;
    cells.push(`<rect x="${(b + 1) * c + 1}" y="${(a + 1) * c + 1}" width="${c - 2}" height="${c - 2}" rx="3" class="b${k}"/><text x="${(b + 1.5) * c}" y="${(a + 1.5) * c}" class="cell-t">${a * b}</text>`);
  }
svg(`<svg viewBox="0 0 ${14 * c} ${14 * c}" width="${14 * c}">${cells.join('')}</svg>`, { caption: `${strong} of 169 facts strong (box 4 or 5)` });
```
