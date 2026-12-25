---
title: Times Table Mastery
summary: The 13 tables, each with Learn, Practice and Master, the tips, and how mastering a table marks its facts.
shots: 390-light-5-tables, 390-light-6-table-learn, 390-light-15-sample-tables
---
The chapter [[multiplication-practice|Multiplication practice]] explains the three steps.

@@ ^
**`TIPS`**: one tip per table, from "Anything times 0 is 0" to "Times 12: times 10 plus times 2 (12 × 7 = 70 + 14 = 84)". Several are strategies built on easier tables (6 is 5 plus one more group, 8 is doubling three times, 9 is 10 minus one group); 7 gets the "5, 6, 7, 8" memory trick (56 = 7 × 8).

@@ "V.tables = () => {"
**`V.tables`**: the rules in one line, then a tile per table, ×0 to ×12, each with three marks (📖 learned, ✏️ practised, 🏁 mastered, or ○ for not yet) and a green tile once mastered. Then a Speed Round button.

@@ "V.table = () => {"
**`V.table`**: one table, with tabs Learn · Practice · Master (a ✓ on each step done).

- **Learn**: the tip in a rule box, `n × 0` to `n × 12` in two columns with the answers in orange, a reminder that each answer is `n` more than the one before, and **I studied it → Practice**.
- **Practice**: the rules (all 13 facts in random order, no timer, hints allowed, 12 of 13 to pass).
- **Master**: the rules (20 facts, 18 right before 60 seconds run out), with a tip to pass Practice first. The Master test isn't locked behind Practice.

@@ "ACTS.ttab = d => {"
**Switching tabs** changes the route in place (`replaceState`), so Back leaves the table rather than stepping back through its tabs.

@@ "ACTS.tlearned = () => {"
**I studied it** marks the table as learned, saves, and moves to Practice.

@@ tableFact
**`tableFact(n, k)`**: the fact `n × k` as a card. Half the time the factors are swapped (`k × n`), so both orders get practised; they're tracked as separate facts. The hint counts by `n` up to the step before the answer: for 7 × 4, "Count by 7s 4 times: 7, 14, 21, …?". For 0 it says "Anything times 0 is 0."

@@ "ACTS.tstart = d => {"
**Practice**: the 13 facts `n × 0` to `n × 12`, shuffled, with hints. 12 right marks the table as practised, with confetti; otherwise "Keep practicing" and how many are needed.

@@ "let last = -1;"
**Master**: 20 random facts from the table (never the same one twice in a row), 60 seconds, quicker pauses (0.2 s right, 0.9 s wrong). 18 right with time left marks the table as learned, practised **and** mastered, and puts all 26 of its facts (`n × k` and `k × n`) into box 4 at least, so they turn light green on the multiplication grid. Running out of time shows "Time ran out!", otherwise "Almost!".

The time check is "did the clock run out before the session finished". The session finishes a moment after the last answer (after the 0.2 s pause), so a 20th answer at 59.9 seconds can still count as out of time; see [Optimizations & corrections](#/issues).

@@ "ACTS.tagain = () => render();"
**Go again** draws the table screen again, at the same tab.
