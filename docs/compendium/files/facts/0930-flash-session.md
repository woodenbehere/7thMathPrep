---
title: Flash card sessions
summary: A flash card session with the saved choices, and the daily facts session from the home screen.
shots: 390-light-2-flash-card
---
@@ ^
**`V.flash`** starts a session one of two ways:

| | Flash cards | Daily facts (from home) |
|---|---|---|
| Operations | the saved choices | all four |
| Numbers | the saved choices | 0–12 |
| Cards | 10, 20, 40 or 60 | the daily goal |
| Style | type or flip | type |

For daily facts, every × and ÷ fact is in the list, but each + and − fact only has a 1 in 4 chance of being included, so about three quarters of the cards are multiplication and division, the facts a 7th grader most needs.

Each card is chosen by [[pickFact]] from the list (never the same one twice in a row) and turned into a question by [[factQ]]. The end card shows how many facts have been answered today.

@@ "ACTS.flashagain = () => {"
**Go again** draws the screen again, which starts a fresh session with the same settings.
