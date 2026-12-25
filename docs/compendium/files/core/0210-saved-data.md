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
| `lastUnit` | The unit of the lesson opened most recently, for Up next |
| `lastBackup`, `backupSnooze` | The day of the last export, and a day before which the backup reminder stays quiet |
| `settings` | Lesson lock, daily goal, and the flash card choices |
| `totals` | Facts and lesson problems answered and right, all time |

@@ S
**`S`** is the record in use, the one the whole app reads and changes.

@@ "try {"
**Loading**: the saved text is read and laid over a fresh record, so any part missing from an older save gets its default. If the saved text can't be read, the app doesn't fail to open: it first **copies the unreadable text** to `7thMathPrep.v1.broken`, so the next save can't destroy it, notes `loadProblem` (start-up then shows a toast suggesting a backup be imported), and starts with a fresh record.

@@ F0
The top-level layering only fills in whole missing parts. **`F0`** fills in missing pieces *inside* the four parts that have them: the settings, the flash card choices, the totals and the streak. A save made before a setting existed still gets that setting's default.

@@ noSave
**`noSave`**: set just before the app reloads with different progress (importing a backup, resetting). A hidden page saves (see [[app/1210-start-up.js]]), and a reload hides the page, so without this the old progress would be saved straight back over the backup or the reset.

@@ save
**`save()`**: writes the record to storage as text, unless `noSave` is set. If storage refuses (full, or a private-browsing mode), the app carries on; the change just isn't kept.

@@ day
**`day(dk)`**: a day's record in `S.days`, created the first time it's asked for. Today unless a day key is given: a fact session passes the day it started on.

@@ streakNow
**`streakNow()`**: the streak to show. It only counts if the goal was last met today or yesterday; otherwise the run is broken and it shows 0, even though `S.streak.count` still holds the old number until the next goal day.

@@ goalProblems
**The daily goal**: `S.settings.goal` math facts (20 unless changed), **or** half that many lesson problems (**`goalProblems()`**, 10 by default), so a day spent on lessons keeps the streak too. **`goalMet(d)`** asks whether a day's record has reached either; **`goalPct(d)`** is how far along the better of the two is, for the home screen's bar. Bonus-drill answers count as facts here.

@@ bumpStreak
**`bumpStreak(dk)`**: called after every fact answer and every lesson answer. If the day `dk` (today, unless a fact session started before midnight) has met its goal and hasn't been counted yet (`S.streak.last` is earlier), the streak goes up by one if the day before `dk` was the last one counted, or starts again at 1. Then the best run is updated, a toast and confetti celebrate, and the 🔥 number in the header changes on the spot. Because it runs after every answer, the day counts the moment the goal is reached, even halfway through a session.
