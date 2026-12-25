---
title: The Speed Round
summary: As many multiplication facts as possible in 60 seconds.
---
@@ ^
**`V.speed`**: the rules and the best score so far, and **Go!**.

@@ "ACTS.spgo = () => {"
**The round**: every multiplication fact from 0 to 12, chosen by [[pickFact]], so weaker facts come up more often even here. 60 seconds, no card limit, and very short pauses (0.12 s after a right answer, 0.7 s after a wrong one, just long enough to see the correct answer). Every answer is recorded in the fact engine. At the end, a new best is saved and announced as "🏆 New best!".
