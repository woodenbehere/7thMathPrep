---
title: Core
summary: Setup, saved progress and the streak, and moving between screens.
---
The foundations the screens stand on. The chapters [[how-progress-is-kept|How progress is kept]] and [[screens-and-taps|Screens and taps]] explain the ideas.

- [[core/0200-setup.js]] names the lesson library `G` and holds small helpers (`$`, `esc`, day keys).
- [[core/0210-saved-data.js]] loads and saves the record [[S]] and keeps the daily streak.
- [[core/0700-routing.js]] moves between screens: [[go]], Back, the one tap handler, the header and [[render]]. It's numbered after the fact engine, lessons, achievements and the keypad, though nothing in it needs them to run first.
