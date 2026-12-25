---
title: Achievements
summary: The 16 achievements, what earns each, and the check that awards them.
---
@@ ^
**`ACH`**: each achievement as `[id, icon, name, description, test]`, where `test` is a function that says whether it's earned now:

| | Achievement | Earned by |
|---|---|---|
| 🃏 | First Card | the first math fact |
| 💯 | Century | 100 facts |
| ⚙️ | Fact Machine | 1,000 facts |
| 🔥 | On a Roll | a 3-day streak |
| 📅 | Week Warrior | a 7-day streak |
| 🏆 | Unstoppable | a 30-day streak |
| ✖️ | Table Tamer | mastering a times table |
| 👑 | Times Table Champion | mastering all 13 |
| 🟩 | Green Grid | all 169 multiplication facts in box 4 or 5 |
| ⚡ | Lightning | 30 or more in a Speed Round |
| 📘 | First Lesson | passing a lesson check |
| 🎯 | Flawless | 5 out of 5 on a lesson check |
| 🧩 | Unit Complete | every lesson in a unit |
| 🎒 | 6th Grade Solid | all five review units |
| 🎓 | 7th Grade Ready | all six 7th grade units |
| 📝 | Test Ready | 90% or more on a Mixed Review |

Streak achievements read the **best** streak, so they're kept even after a run is broken.

@@ checkAch
**`checkAch()`**: runs every test not yet earned; each newly earned one gets today's date and a toast ("✖️ Achievement: Table Tamer"). Earned achievements are never taken away. It runs after every fact session, lesson practice, check and review, and saves. The loop takes each entry apart as it goes (`[id, ic, t, , test]`, skipping the description), so it can call the test directly.
