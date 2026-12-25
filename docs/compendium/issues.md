Found by hand while restructuring the app and writing this book. None has been fixed yet: each says where to look and what could be done.

## [medium] [Data safety] A fact session saves only when it ends
Facts answered in a flash card, daily facts, times table or Speed Round session are recorded in memory as they're answered ([[recordFact]]), but [[runFacts]] only saves in `finish()`. If the app is closed or the phone locks and the browser drops the page halfway through a 40-card session, those answers, the boxes they moved, and today's count are lost.

**Fix:** call [[save]] after each answer in `score()` (it's a small write), or at least every few cards and when the page is hidden (`visibilitychange`).

## [medium] [Streak] The daily goal is only checked at the end of a session, and only facts count
[[bumpStreak]] runs only from `finish()`. A student who reaches the goal partway through a longer session and then leaves doesn't get the day counted until a later session finishes, and if none does that day, the streak breaks. Separately, lesson problems and the bonus drills never count toward the goal, so a day spent on lessons breaks the streak too.

**Fix:** call [[bumpStreak]] after each recorded answer. Decide whether lesson problems (or drills) should count, for example "20 facts **or** 10 lesson problems".

## [medium] [Updates] A new version appears one launch late
[[sw.js]] answers every request, the page included, from the saved copy first and fetches a fresh copy in the background. So after a release, the first launch still shows the old app.

**Fix:** answer the page network-first with the saved copy as the offline fallback, as RoseGardenOfMary's service worker does, and keep stale-while-revalidate for icons and the manifest.

## [medium] [Data safety] An unreadable save is replaced without a word
If the saved record can't be read (it shouldn't happen, but storage can be damaged), [[core/0210-saved-data.js]] starts with a fresh record, and the next save overwrites the damaged text for good. The student just sees their progress gone.

**Fix:** before starting fresh, copy the unreadable text to a second key (`7thMathPrep.v1.broken`) and show a toast suggesting a backup be restored.

## [low] [Backup] No reminder to back up
Progress lives only on the phone; clearing the browser's data erases it. Export exists in Settings, but nothing suggests using it.

**Fix:** a gentle reminder on the home screen when the last export is more than a few weeks old, like RoseGardenOfMary's backup reminder.

## [low] [Look] No dark mode
The app keeps its light graph-paper look in a phone's dark mode (the smoke test's dark screenshots match the light ones). Other Parden Web Apps follow the phone's setting.

**Fix:** a second palette under `@media (prefers-color-scheme: dark)` in [[src/css/0010-colours-and-page.css]], plus the few colours written inline (the grid's box colours, the wrong-answer box).

## [low] [Convention] The version isn't shown anywhere
Parden Web Apps show their version in the footer, which makes it easy to tell whether a phone has the latest copy. 7thMathPrep's [[footer]] has no version, so the build's `@@VERSION@@` marker goes unused.

**Fix:** add `v@@VERSION@@` to the footer text in [[ui/0600-toasts-and-timers.js]] and a version check to the smoke test.

## [low] [Lessons] "Up next" always points at the 6th grade review first
[[nextLesson]] walks the units in order, so a student working in a 7th grade unit keeps seeing 6th grade review lessons as "Up next" until all 20 are passed.

**Fix:** make Up next the next open lesson in the unit worked in most recently, or add a setting for where to start.

## [low] [Correctness] A Master test finished at 59.9 seconds can fail as "out of time"
The session finishes 0.2 s after the 20th answer. If the clock reaches 0 in that pause, `timeUp` is set and the 18-of-20 pass is refused ([[facts/0940-times-tables.js]]).

**Fix:** in `score()`, finish at once when the last card is answered, or note the time of the last answer and judge by that.

## [low] [Correctness] Flash card Start is disabled in one valid case
With + (or −) and × chosen but no numbers for × and ÷, Start is disabled although the + facts alone would make a session ([[facts/0910-flash-setup.js]]).

**Fix:** enable Start whenever `factList(f.ops, f.nums).length > 0`.

## [low] [Wording] "Unit complete!" after a unit's last lesson, even when it isn't
With the lesson lock off, passing a unit's last lesson shows "Unit complete! 🧩" even if earlier lessons in the unit aren't passed ([[lessons/1000-lesson-screens.js]]).

**Fix:** use [[unitDone]] to decide the message.

## [low] [Settings] Importing the same file twice in a row does nothing
The file picker only reports a change, so choosing the same backup file a second time (say, after cancelling the confirm) doesn't trigger the import ([[app/1200-settings.js]]). Export also never releases its temporary link (a tiny leak).

**Fix:** clear the picker's value after reading (`f.value = ''`), and `URL.revokeObjectURL` after the download starts.

## [low] [Drills] The integer drill favours −5 and 4
To avoid 0, the sign-rules drill swaps a 0 for −5 (first number) or 4 (second), so those come up about twice as often as other numbers ([[facts/0960-bonus-drills.js]]).

**Fix:** use `G.R` with a retry, or the lessons' [[RN]], for numbers that are never 0.

## [low] [Days] A session that runs past midnight splits across two days
Each answer is counted on the day it's given, so a 20-card session started at 11:59 p.m. can leave neither day at the goal. This turned up during testing, when a smoke-test run crossed midnight.

**Fix:** count a session's facts on the day it started, or simply accept it (it's rare).

## [low] [Code] Small tidy-ups
- `if (typeof module !== 'undefined') module.exports = MathGen;` in [[math/0150-answer-checking.js]] is left from testing the lessons in Node; in the browser it does nothing.
- [[MathGen]] includes `gcd`, `F` and `fa`, which the screens never use through it (they reach them directly now that everything shares one scope).
- [[checkAch]] looks each achievement up again with `ACH.find(...)` though the loop already has it.
- The unit-conversion hint ([[curriculum/0040-g6-ratios.js]]) makes "foot" from "feet" with `.replace('fee', 'foo')`. It works for this list, but a singular name per unit would be clearer.
- The keypad's ⌫ key has no `aria-label`, so a screen reader reads the symbol.

**Fix:** remove or rename as listed; each is a one-line change.
