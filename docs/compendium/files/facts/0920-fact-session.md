---
title: The fact session runner
summary: One runner for flash cards, daily facts, times tables, the Speed Round and drills, and the card shown at the end.
shots: 390-light-2-flash-card, 390-light-3-flash-end
---
Every fact screen is this one runner with different settings. The chapter [[flash-cards|Flash cards]] shows how the pieces fit.

@@ ^
**`FS`**: the session in progress, or `null` between sessions.

@@ runFacts
**`runFacts(cfg)`** takes the session's settings:

| Setting | What it does | Used by |
|---|---|---|
| `next()` | Returns the next card: its question, answer, and fact key if it's a tracked fact | all |
| `total` | Number of cards (none: until time runs out) | not the Speed Round |
| `time` | Seconds on the clock | Master test, Speed Round |
| `mode` | `type` or `flip` | flash cards |
| `hint` | Show a 💡 Hint button | table practice |
| `pad` | Which extra keypad keys | drills |
| `okPause`, `wrongPause` | How long to show ✓ or the correct answer | timed sessions are quicker |
| `onEnd(r)` | What to show at the end | all |

It notes the day the session started (`FS.dk`) and keeps a tally `R` (right, wrong, count, each answer's time, the cards missed, and whether time ran out) and draws the screen: the bar above the card (count, timer, ✓ score), the progress bar if there's a total, the card with its answer line (hidden until revealed in flip mode), the hint button, and the keypad.

@@ runFacts / if (cfg.time)
**The clock**, for timed sessions: the end time is fixed when the session starts, and a check four times a second shows the whole seconds left and finishes the session at 0. Working from a fixed end time, rather than counting ticks, means the clock can't drift if the phone is slow. Once the last card is answered the session counts as done, so a clock that reaches 0 in the short pause after the 20th answer of a Master test doesn't turn a pass into "time ran out".

@@ runFacts / function next()
**`next()`**: finishes if the total is reached; otherwise gets the next card, clears the colours, the feedback and any hint, shrinks the question's text if it's long, updates the count and the bar, starts the answer timer, and either starts the keypad or shows **Show answer** for a flip card.

@@ runFacts / function score(ok)
**`score(ok)`**: one answer. `busy` makes sure a double tap can't score the same card twice. It notes the time taken and records the fact with [[recordFact]], on the session's day. A bonus-drill card isn't a tracked fact, but it's still added to the day's count. Then it checks the daily goal ([[bumpStreak]]) and **saves**, so nothing answered is lost if the app is closed halfway. Then:

- **Right**: the card flashes green with "✓ Nice!", "✓ Yes!", "✓ Correct!" or "✓ Got it!".
- **Wrong**: the card flashes red and shows the fact with its answer ("7 × 8 = **56**"), and the phone gives a short buzz where it can.

After a pause (0.38 s when right, 1.7 s when wrong, unless the session says otherwise) the next card comes.

@@ runFacts / function submit(v)
**`submit(v)`**: compares what was typed with the answer, allowing a fraction typed with "/" and a leading decimal point. The comparison allows a tiny difference, for decimal answers like 0.125 in the drills.

@@ runFacts / function finish()
**`finish()`**: stops the clock and the keypad, ends the session, checks achievements ([[checkAch]], which saves), and shows the end card.

@@ pickOne
**`pickOne(list)`**: one item at random, for the "✓ Nice!" words.

@@ "ACTS.freveal = () => {"
**Flip mode**: **Show answer** notes how long it took to reveal, shows the answer, and swaps in **✗ Not yet** and **✓ Knew it**.

@@ "ACTS.fflip = d => {"
**Not yet / Knew it** scores the card, using the time up to the reveal (not the time spent deciding which button to press), so a fact recalled within 4 seconds still moves up a box.

@@ "ACTS.fhint = () => {"
**💡 Hint** shows the card's hint (the times tables' skip-counting).

@@ endCard
**`endCard(title, r, extra, again)`**: the end of every fact session. A big emoji (🌟 for 90% or more, 👍 for 70% or more, 💪 otherwise), the title, the score, the average time per answer (and "Time!" if the clock ran out), any extra line, up to 16 missed facts under "Practice these:" (each only once), and **Go again** and **Done**. Done goes back. A perfect run of 10 or more gets confetti.

@@ uniqBy
**`uniqBy(list, key)`**: the list with repeats removed, judged by `key`.
