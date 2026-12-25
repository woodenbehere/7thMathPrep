---
title: The smoke test
summary: Walks through the app in a real browser at three widths, light and dark, and fails on any script error.
---
See [[build-and-tools|The build and the tools]]. Its screenshots are the ones in this book.

@@ ^
Finds Playwright (the library that drives a browser) and Chrome, and the folder for screenshots (`smoke-out/`, or `--out=DIR`).

@@ "const TYPES = {"
**A tiny web server** for the repo, on a free port, so the page, the service worker and the manifest load the way they do on GitHub Pages rather than from a `file://` address.

@@ "function SAMPLE() {"
**`SAMPLE()`**: made-up progress for a student called Avery, about three weeks in: 16 practice days out of the last 21, most of the multiplication grid strong, 9 tables mastered, 20 lessons passed (one more tried and failed), three Mixed Review scores going up, 9 achievements. Dates are counted back from today, so the screenshots always look current. Nothing in it is real data.

@@ "const browser = await pw.chromium.launch"
**Six runs**: widths 344 (Samsung folded), 390 (iPhone) and 884 (Samsung unfolded), each in light and dark. Each run gets a fresh browser profile (so no saved progress), Google Fonts blocked (the sandbox may not reach them), and two listeners that note any script error or console error. The dark runs photograph the app's dark palette.

@@ "const step = async"
**`step(what, fn)`** runs one part of the walk-through and records a failure without stopping the rest, so one broken screen doesn't hide problems in the next. **`shot`** saves a screenshot named by width, scheme and step; **`tap`** clicks an element from inside the page, which ignores anything overlapping it (the test checks the app's logic, not where a finger lands).

@@ "await step('name'"
**The walk-through:**

1. Type a name on the welcome card and check it's saved in [[S]], and that the footer shows the version from `sw.js`.
2. **Daily facts**: read each fact off the card, type the right answer, and check that 20 answers reach the daily goal and start a 1-day streak.
3. **Flash card setup**: switch ÷ on and check the setting.
4. **Times table 7**: Learn, then all 13 Practice facts, and check the table is marked as practised.
5. **A lesson** (Operations with Rational Numbers): the Learn tab, then the first practice problem with its hint.
6. The **Progress** and **Settings** screens.
7. **A well-used copy**: save [[tools/smoke.mjs|SAMPLE()]] in place of the progress (setting the app's `noSave` first, as Import does, so the reload can't save the old progress back), reload, and photograph home (with the backup reminder, since the sample has no backup), progress, lessons, a unit, the tables and the review screen.

@@ "await browser.close();"
Lists every problem and exits with an error if there were any; otherwise says how many runs passed.
