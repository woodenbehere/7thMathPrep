---
title: Flash cards
summary: Every fact as a key, five boxes from "needs work" to "mastered", and why missed facts keep coming back.
---
Flash cards, daily facts, the times tables and the Speed Round all share one engine, [[facts/0300-fact-engine.js]], and one session runner, [[runFacts]].

!shot 390-light-2-flash-card | A daily-facts card

## Every fact has a key

A fact is written as `op:a:b`: `mul:7:8` is 7 × 8, `div:7:8` is 56 ÷ 8. Subtraction and division are stored as the addition or multiplication they undo, so their answers are always whole numbers from 0 to 12. [[factQ]] turns a key into its question and answer; [[factList]] lists every key for the chosen operations and numbers. 7 × 8 and 8 × 7 are separate facts: a student who knows one often hesitates on the other.

## Five boxes

Each fact the student has answered sits in a **box** from 1 to 5, an idea from the Leitner flash card system (cards move forward a box when known, back to the first when missed). Box 0 means never seen.

| After an answer | The fact moves to |
|---|---|
| Right, in under 4 seconds | the next box up (at most 5) |
| Right, but slower | stays put (at least box 1): known, but not by heart yet |
| Wrong | box 1 |

The 4-second line is in [[recordFact]]. In flip mode, the time counted is the time until **Show answer** is tapped, not the time spent choosing ✓ or ✗.

## Picking the next card

[[pickFact]] draws at random, with each fact weighted by its box:

| Box | new | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Weight | 12 | 25 | 16 | 9 | 4 | 1 |

So a missed fact is **25 times** as likely as a mastered one, and twice as likely as a new one. It's never fully dropped: a mastered fact still turns up now and then, which is how it stays mastered. The card just shown is never shown twice in a row.

Here's the engine with a pretend student who knows most of the 6, 7 and 8 tables but often misses five tricky facts. Watch which cards come up most.

```try
id: leitner
title: Missed facts keep coming back
kind: logic
show: pickFact, recordFact
inputs: 1,000 cards = 1000 | 300 cards = 300 | 100 cards = 100
ideas: Make box 1 less pushy: change `(6 - box(k)) ** 2` to `6 - box(k)` and see the tricky facts' share fall | Make the student miss the tricky facts only 20% of the time: change `0.6` to `0.2` | Give new facts more weight: change the `12` to `40`
---
S = { facts: {}, totals: { facts: 0, factsRight: 0 }, days: {} };
const list = factList(['mul'], [6, 7, 8]);
const tricky = ['mul:7:8', 'mul:8:7', 'mul:6:7', 'mul:7:6', 'mul:8:6'];
const seen = {};
let last = null;
for (let i = 0; i < input; i++) {
  const k = pickFact(list, last);
  last = k;
  seen[k] = (seen[k] || 0) + 1;
  const ok = tricky.includes(k) ? Math.random() > 0.6 : true; // misses tricky facts 60% of the time
  recordFact(k, ok, 2000);
}
const share = tricky.reduce((a, k) => a + (seen[k] || 0), 0) / input;
print(`${list.length} facts in play; the 5 tricky ones are ${(5 / list.length * 100).toFixed(0)}% of them but got ${(share * 100).toFixed(0)}% of the cards.`);
const top = Object.entries(seen).sort((a, b) => b[1] - a[1]).slice(0, 10);
self.table(top.map(([k, n]) => [factQ(k).q, n, box(k)]), ['Fact', 'Times shown', 'Box now']);
```

## A session

[[runFacts]] runs every fact session with a few settings: how to get the next card, how many cards or how many seconds, type or flip, hints, and what to do at the end. It draws the card and keypad, times each answer, flashes the card green or red, records the answer, and at the end saves, checks the daily goal and achievements, and shows [[endCard]] with the score and up to 16 missed facts to practise.

| Session | Cards | Clock | Facts |
|---|---|---|---|
| Daily facts (home) | the daily goal | – | all four operations, about ¾ of them × and ÷ |
| Flash cards | 10, 20, 40 or 60 | – | the chosen operations and numbers |
| Table practice | 13 | – | one table, in random order, with hints |
| Master test | 20 | 60 s | one table |
| Speed Round | as many as possible | 60 s | all multiplication |
| Bonus drills | 20 | – | squares, conversions, signs (not tracked as facts, but counted toward the day's goal) |

Every answer is recorded **and saved** as it's given, and the daily goal is checked after each one, so leaving halfway loses nothing and a goal reached mid-session counts at once. A session also counts on the day it started, so one that runs past midnight isn't split across two days.

## Flash card setup

!shot 390-light-4-flash-setup | Choosing what to practise

[[facts/0910-flash-setup.js]] saves the choices every time a chip is tapped, so the next session starts the same way.
