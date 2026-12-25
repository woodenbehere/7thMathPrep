---
title: How progress is kept
summary: One saved record holds everything: facts and their boxes, tables, lessons, days, the streak, achievements and settings.
---
Everything a student does lives in one object, [[S]], saved in the browser's storage on the phone under the name `7thMathPrep.v1`. There's no account and no server: the progress belongs to that phone (and to backup files made from it).

!shot 390-light-12-sample-progress | Progress for the sample student

## The record

| Part | Example | Written by | Read by |
|---|---|---|---|
| `facts` | `"mul:7:8": { b: 3, n: 9, r: 7 }`: box 3, answered 9 times, 7 right | [[recordFact]], Master test | [[pickFact]], the grid, achievements |
| `days` | `"2026-12-24": { facts: 23, right: 21, problems: 6 }` | [[recordFact]], [[submitP]] | daily goal, the last 7 days |
| `streak` | `{ count: 4, best: 9, last: "2026-12-24" }` | [[bumpStreak]] | header, home, achievements |
| `tables` | `"7": { l: true, p: true, m: false }` | Times Table Mastery | tiles, home, achievements |
| `lessons` | `"g7c3": { pr: 6, best: 3 }` (no `passed` yet) | lesson practice and checks | unlocking, Up next, unit progress |
| `reviews` | `[{ date, right: 14, n: 15, pct: 93 }, …]` | Mixed Review | review history, Test Ready |
| `drills`, `speedBest` | best scores | drills, Speed Round | Facts tab, Lightning |
| `ach` | `"t1": "2026-12-06"` | [[checkAch]] | Progress screen |
| `totals` | facts and problems, answered and right | every answer | Progress stats, Century, Fact Machine |
| `settings` | lock, goal, flash card choices | Settings, flash setup | everywhere |

Days are **day keys** like `2026-12-24`, made by [[dstr]] in the phone's own time zone, so a session at 9 p.m. counts for that day, not for the next day in UTC.

## Loading and saving

On start-up, the saved text is read and laid over a fresh record ([[core/0210-saved-data.js]]), so a save from an older version gets defaults for anything it lacks, even settings added later. If the saved text can't be read at all, the app starts fresh rather than not opening.

**When it saves:** after every lesson answer, at the end of every fact session, and on every settings change. A fact session left halfway is the one gap (see [[flash-cards|Flash cards]]).

## The streak

The **daily goal** is a number of math facts (20 unless changed in Settings). When a fact session ends and today's facts have reached it, [[bumpStreak]] adds a day: one more than yesterday's streak, or a new streak of 1 if yesterday was missed. The header and home screen show [[streakNow]], which counts a streak as alive only if the goal was met today or yesterday.

```try
id: streak
title: When a streak is alive
kind: rules
show: streakNow
ideas: Allow a one-day grace period: in streakNow, change `S.streak.last === yday()` to `S.streak.last >= dstr(new Date(Date.now() - 2 * 864e5))` and see 2 days ago keep its streak | Change the saved count from 6 to 30 and see it only matters while the streak is alive
---
const ago = n => dstr(new Date(Date.now() - n * 864e5));
const rows = [0, 1, 2, 5].map(n => {
  S = { streak: { count: 6, best: 9, last: ago(n) } };
  return [n === 0 ? 'today' : n === 1 ? 'yesterday' : n + ' days ago', 6, streakNow()];
});
self.table(rows, ['Goal last met', 'Saved count', 'Streak shown']);
```

Lesson work doesn't count toward the goal, only math facts; neither do the bonus drills. See [Optimizations & corrections](#/issues).

## Achievements

[[progress/0500-achievements.js]] defines 16, each with a test. [[checkAch]] runs after every session and awards anything newly true, with the date and a toast. They're never taken away, and streak achievements read the best streak, so a broken run keeps what it earned.

```try
id: achievements
title: Which achievements a student has
kind: rules
show: ACH
inputs: First day = 0 | Three weeks in = 1 | Year's end = 2
ideas: Give the first-day student a 30 in the Speed Round: change `[0, 27, 38]` to `[30, 27, 38]` | Master every table for the three-weeks student: change the `tables[t] = …` line to `tables[t] = { m: input > 0 };`
---
// the lessons load the app's own table() helper, which takes over the name, so send the table to the page directly
const showTable = (rows, cols) => send({ t: 'table', cols, rows: rows.map(r => r.map(String)) });
const passedIds = [[], ['g6n1', 'g6n2', 'g6n3', 'g6n4', 'g6n5', 'g6r1', 'g6r2', 'g7n1'], allLessons().map(l => l.id)][input];
const lessons = {};
passedIds.forEach((id, i) => (lessons[id] = { passed: true, best: i % 3 ? 4 : 5 }));
const tables = {}, facts = {};
for (let t = 0; t <= 12; t++) tables[t] = { m: input === 2 || (input === 1 && (t <= 6 || t === 10 || t === 11)) };
for (let a = 0; a <= 12; a++) for (let b = 0; b <= 12; b++) facts[`mul:${a}:${b}`] = { b: input === 2 ? 5 : input === 1 ? 3 : 0 };
S = { totals: { facts: [20, 1240, 6100][input] }, streak: { best: [1, 9, 34][input] }, tables, facts, lessons,
  speedBest: [0, 27, 38][input], reviews: input ? [{ pct: input === 2 ? 96 : 80 }] : [] };
showTable(ACH.map(([id, ic, t, d, test]) => [ic + ' ' + t, d, test() ? '✓' : '']), ['Achievement', 'Earned by', 'Has it']);
```

## What the screens show

!shot 390-light-11-sample-home | Home: today's facts, the streak, Up next

- **Home**: today's facts against the goal, the streak, the next lesson, tables mastered, lessons passed.
- **Progress**: six totals, a bar chart of the last seven days (green when the goal was met), each unit's lessons passed, the multiplication grid, and all 16 achievements.
- **Times tables** and **units**: their own ✓ marks and scores.

Backups and reset are in [[settings-backup-offline|Settings, backups and working offline]].
