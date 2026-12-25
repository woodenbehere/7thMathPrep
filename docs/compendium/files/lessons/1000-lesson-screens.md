---
title: The lesson screens
summary: The list of units, a unit's lessons, and a lesson's Learn, Practice and Check tabs and results.
shots: 390-light-13-sample-lessons, 390-light-14-sample-unit, 390-light-7-lesson-learn
---
The chapter [[practice-checks-review|Practice, checks and review]] explains the flow.

@@ ^
**`V.lessons`**: a Mixed Review tile, then the units under **6th Grade Review** and **7th Grade**, each with its icon, lessons passed out of its total (and "✅ Complete"), and a bar. A note at the bottom says the lessons follow the Louisiana Student Standards for Mathematics.

@@ "V.unit = () => {"
**`V.unit`**: one unit's lessons. Each row has its status mark (number, ✓ or 🔒), title, standard, best check score and best practice score, and a 🎯 for a perfect check. An open row opens the lesson; a locked row gets the `locked` action instead.

@@ "ACTS.locked = () =>"
**A locked row** shows a toast: "🔒 Pass the lesson before this one first".

@@ "V.lesson = () => {"
**`V.lesson`**: notes the lesson's unit as the one worked in last (for Up next), then shows the lesson's grade, unit and standard and three tabs:

- **Learn**: the lesson's `learn` HTML in a card, and **Practice →**.
- **Practice**: what to expect (10 new problems, hints, a second try, the full solution), the best practice score, and **Start practice**.
- **Check**: the rules (5 questions, no hints, one try, 4 to pass), the best score and whether it's passed, and **Start check**.

@@ "ACTS.ltab = d => {"
**Switching tabs** changes the route in place, so Back leaves the lesson.

@@ "ACTS.lstart = d => {"
**Starting practice or the check** runs [[runProblems]] with the lesson's own generator: 10 problems for practice, 5 for the check. At the end:

- **Practice**: the best score of right-first-time answers is kept, and the card offers **Practice again** or **Take the check →**.
- **Check**: the best score is kept, and 4 or more marks the lesson **passed** for good (a later lower score doesn't undo it). A pass gets confetti and **Next lesson →**, or **Back to unit** after a unit's last lesson; otherwise **Review lesson** and **Try again**. The card says "Unit complete! 🧩" only when [[unitDone]] says every lesson in the unit is passed; after a unit's last lesson with earlier ones still open (possible with the lock off), it says "That was the last lesson in this unit.

@@ "ACTS.lretry = d =>"
**Practice again / Try again** start the same thing again.
