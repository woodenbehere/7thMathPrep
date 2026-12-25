---
title: The fact engine
summary: Every math fact from 0 to 12, the five Leitner boxes, choosing the next fact, and recording an answer.
---
The heart of the flash cards. The chapter [[flash-cards|Flash cards]] explains the idea, with a live example.

@@ ^
**`OPN`**: the four operations and their signs.

**`factQ(k)`**: turns a fact's key into its question and answer. A key is `op:a:b`:

| Key | Question | Answer |
|---|---|---|
| `add:7:8` | 7 + 8 | 15 |
| `sub:7:8` | 15 − 8 | 7 |
| `mul:7:8` | 7 × 8 | 56 |
| `div:7:8` | 56 ÷ 8 | 7 |

Subtraction and division are stored as the addition or multiplication they undo, so their answers are always whole numbers from 0 to 12 and never negative.

@@ factList
**`factList(ops, nums)`**: every fact for the chosen operations. For × and ÷ only facts that use one of the chosen numbers are included (dividing by 0 is skipped); + and − always use all of 0 to 12. All four operations together make 13 × 13 × 3 + 13 × 12 = 663 facts.

@@ box
**`box(k)`**: which box a fact is in: 0 if it's never been answered, otherwise 1 (needs work) to 5 (mastered).

@@ pickFact
**`pickFact(list, last)`**: chooses the next fact, at random but weighted by box:

| Box | 0 (new) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Weight | 12 | 25 | 16 | 9 | 4 | 1 |

A missed fact (box 1) is 25 times as likely as a mastered one, and about twice as likely as one never seen. The fact just shown gets weight 0, so the same card never comes twice in a row. The pick works like a spinner: draw a number up to the total weight, then walk the list subtracting weights until it runs out.

@@ recordFact
**`recordFact(k, ok, ms)`**: after an answer.

- **Right in under 4 seconds**: up one box (5 at most).
- **Right but slow**: no higher, but at least box 1. Knowing it slowly isn't knowing it by heart yet.
- **Wrong**: back to box 1.

It also adds to the all-time totals and to the day's record, which the daily goal reads. The day is `dk`: a fact session passes the day it started on, so a session that runs past midnight counts on one day instead of being split across two.

@@ tableState
**`tableState(n)`**: a times table's record (learned, practised, mastered), created the first time. **`mastered()`** counts the mastered tables. **`gridStrong()`** counts the multiplication facts in box 4 or 5, out of 169.
