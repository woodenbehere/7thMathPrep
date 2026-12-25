---
title: The units
summary: The 11 units in order, and an index of every lesson by its id.
---
@@ ^
**`UNITS`**: the five 6th grade review units, then the six 7th grade units, each with its id, grade, title, icon and its lessons. This list's order is the order of the Lessons screen, the Progress screen and [[nextLesson]].

@@ LESSONS
**`LESSONS`**: every lesson by id (`LESSONS.g7c3`), filled in below.

@@ "UNITS.forEach(u =>"
Goes through every unit and lesson once, when the app starts, and gives each lesson its unit's id (`unit`) and its place in the unit (`idx`). [[unlocked]] uses `idx` to find the lesson before.
