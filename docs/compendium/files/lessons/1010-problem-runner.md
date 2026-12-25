---
title: The problem runner
summary: Shows a problem, takes the answer by keypad or choice, checks it, gives hints, a second try and the solution, and moves on.
shots: 390-light-8-lesson-problem
---
Used by lesson practice, lesson checks and the Mixed Review. The chapter [[practice-checks-review|Practice, checks and review]] has the rules side by side.

@@ ^
**`PS`**: the problem session: its settings, which problem it's on, how many were right first time, the current problem, tries on it, whether it's answered, and the selected choice.

@@ runProblems
**`runProblems(cfg)`**: starts a session. `cfg` has `total`, `mode` (`practice`, `check` or `review`), `make(i)` (returns problem number `i`) and `onEnd(r)`.

@@ showProblem
**`showProblem()`**: makes the next problem and draws it: "Practice 3 / 10" (or Check, or Review), a badge with the lesson's name in review, the ✓ count, a progress bar, the question, then either the answer line or the choices. Below come a 💡 Hint button (practice only), a **Check** button (multiple choice only), and the keypad with −, . and / plus a reminder of how to type fractions.

@@ "ACTS.pch = d => {"
**Tapping a choice** selects it (navy border). Nothing is checked until **Check**, so a slip of the finger isn't marked wrong.

@@ "ACTS.pcheck = () => {"
**Check** with nothing selected says "Pick an answer first".

@@ "ACTS.phint = () => {"
**💡 Hint** shows the problem's hint.

@@ submitP
**`submitP(v)`**: checks an answer with [[check]].

- **Not a number**: a toast ("Type a number, like 12, −3.5, or 3/4"), and nothing else happens.
- **Right**: counted as right first time if it was the first try, added to the totals and today's record, the card's border turns green, the choices are marked, and a green box shows "✅ Correct!" (or "Correct! Simplified, that's ¾." for an unsimplified fraction) and the worked solution.
- **Wrong, first try, in practice**: a buzz, "❌ Not quite — try again." with the hint, and the answer line cleared (or the wrong choice marked red and deselected). The student gets a second go.
- **Wrong otherwise** (second try, or any try in a check or review): the border turns red, the choices are marked (the right one green, the chosen one red), and a pale red box (`solbox bad`) shows "❌ The answer is …" and the solution.

Then the daily goal is checked ([[bumpStreak]]), since lesson problems count toward it, and the answer is saved at once.

@@ nextBtn
**`nextBtn()`**: once a problem is answered, the buttons become one **Next →** (or **Finish** on the last) and the keypad goes away. Enter on a keyboard presses it.

@@ "ACTS.pnext = () => {"
**Next**: on to the next problem, or at the end, closes the session and hands the score to `onEnd`.
