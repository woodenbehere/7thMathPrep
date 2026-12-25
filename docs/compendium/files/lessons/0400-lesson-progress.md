---
title: Lesson progress
summary: Whether a lesson is passed or unlocked, the next lesson to do, and whether a unit is complete.
---
@@ ^
**`LS(id)`**: a lesson's record (`passed`, `best` check score, `pr` best practice score), or an empty one if it's never been tried. **`passed(id)`**: has its check been passed?

@@ unlocked
**`unlocked(id)`**: can the lesson be opened? Yes if the lesson lock is off in settings, or it's the first lesson of its unit, or the lesson before it in the same unit is passed. Units themselves are never locked, so a class can start any unit; only the order *inside* a unit is enforced.

@@ allLessons
**`allLessons()`**: all 52 lessons in order, 6th grade review first. **`nextLesson()`**: the first one not yet passed that's open: the home screen's "Up next". **`unitDone(u)`**: every lesson in the unit passed.

Because the 6th grade review comes first, "Up next" points at review lessons until all 20 are passed, even for a student working on 7th grade units. See [Optimizations & corrections](#/issues).
