---
title: Practice, checks and review
summary: The three ways a lesson's problems are used, how lessons unlock, and Mixed Review.
---
One runner, [[runProblems]], serves practice, checks and Mixed Review. What differs is the rules.

| | Practice | Check | Mixed Review |
|---|---|---|---|
| Problems | 10, from the lesson | 5, from the lesson | 15, from every passed lesson |
| 💡 Hint button | yes | no | no |
| A wrong answer | "Try again" with the hint, then the solution | the solution | the solution |
| Score kept | best number right first time | best score; 4 or more passes the lesson | every score, with the date |
| Unlocks | – | the next lesson in the unit | – |

!shot 390-light-8-lesson-problem | A practice problem with its hint

## Every answer is saved at once

Unlike fact sessions, [[submitP]] saves after every answer, so closing the app in the middle of a lesson loses nothing that was answered.

## Unlocking

With **Lock lessons in order** on (the default), [[unlocked]] opens the first lesson of every unit, and each later lesson once the one before it is passed. Units are never locked, so a class can start in any unit. With the lock off, everything is open.

```try
id: unlock
title: Which lessons are open
kind: rules
show: unlocked
inputs: Lock on = 1 | Lock off = 0
ideas: Pass Simple Interest too: add `g7c5: { passed: true }` to the lessons and see Percent Error open | Make units lock as well: in unlocked, return false for idx 0 when the unit before isn't done
---
// the lessons load the app's own table() helper, which takes over the name, so send the table to the page directly
const showTable = (rows, cols) => send({ t: 'table', cols, rows: rows.map(r => r.map(String)) });
S = { settings: { lock: !!input }, lessons: { g7c1: { passed: true, best: 5 }, g7c2: { passed: true, best: 4 }, g7c3: { best: 3, pr: 6 } } };
const u = UNITS.find(x => x.id === 'g7c');
showTable(u.lessons.map(l => [l.t, passed(l.id) ? '✓ passed' : '', unlocked(l.id) ? 'open' : '🔒 locked']), ['Lesson', 'Passed', 'Open?']);
```

The check is passed for good: a lower score later doesn't undo it. A failed check offers **Review lesson** and **Try again**, and the Learn tab is always there.

## Mixed Review

!shot 390-light-16-sample-review | Mixed Review with three earlier scores

Once 3 lessons are passed, [[lessons/1020-mixed-review.js]] deals 15 questions out across them in turn, after shuffling them: with 5 passed lessons, 3 questions each. Each question shows its lesson's name, there are no hints, and the score is kept with the date. It's meant as practice for LEAP-style tests, so a student sees which lessons have faded since they were passed.
