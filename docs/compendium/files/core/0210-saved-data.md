---
title: Saved progress
summary: What's saved, how it's loaded safely, saving, today's record, and the daily streak.
---
The chapter [[how-progress-is-kept|How progress is kept]] explains the whole record.

@@ ^
**`fresh()`**: a brand-new record, as a function so each call gives a separate copy. It holds:

| Part | What it is |
|---|---|
| `name`, `created` | The student's name and the day the record began |
| `streak` | Days in a row (`count`), the best run (`best`), and the last day the goal was met (`last`) |
| `days` | One small record per day: facts answered, facts right, lesson problems |
| `facts` | One record per math fact: its box, times answered, times right |
| `tables` | Per times table: learned, practised, mastered |
| `lessons` | Per lesson: passed, best check score, best practice score |
| `drills`, `speedBest` | Best scores in the bonus drills and the Speed Round |
| `reviews` | Every Mixed Review score |
| `ach` | Achievements earned, with the day |
| `settings` | Lesson lock, daily goal, and the flash card choices |
| `totals` | Facts and lesson problems answered and right, all time |

@@ S
**`S`** is the record in use, the one the whole app reads and changes.

@@ "try {"
**Loading**: the saved text is read and laid over a fresh record, so any part missing from an older save gets its default. If the saved text can't be read, the app starts with a fresh record instead of failing to open. The next save then replaces the unreadable one; see [Optimizations & corrections](#/issues).

@@ F0
The top-level layering only fills in whole missing parts. **`F0`** fills in missing pieces *inside* the four parts that have them: the settings, the flash card choices, the totals and the streak. A save made before a setting existed still gets that setting's default.

@@ save
**`save()`**: writes the record to storage as text. If storage refuses (full, or a private-browsing mode), the app carries on; the change just isn't kept.

@@ day
**`day()`**: today's record in `S.days`, created the first time it's asked for.

@@ streakNow
**`streakNow()`**: the streak to show. It only counts if the goal was last met today or yesterday; otherwise the run is broken and it shows 0, even though `S.streak.count` still holds the old number until the next goal day.

@@ bumpStreak
**`bumpStreak()`**: called at the end of every fact session. If today's facts have reached the daily goal and today hasn't been counted yet, the streak goes up by one (or starts again at 1 if yesterday was missed), the best run is updated, a toast and confetti celebrate, and the 🔥 number in the header is updated on the spot.

Only math facts count toward the goal, and only at the end of a session; see [Optimizations & corrections](#/issues).
