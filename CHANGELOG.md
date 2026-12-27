# Changelog

## v5 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## v4 — 2026-12-25
Fixed all fifteen findings from the compendium's first review:
- **Nothing is lost mid-session**: every fact answer is saved as it's given, and the app also saves when it goes into the background.
- **The streak counts the moment the goal is met**, even halfway through a session. The daily goal is now 20 facts **or** 10 lesson problems (half the fact goal), and bonus-drill answers count as facts.
- **Updates show on the first launch**: the service worker fetches the page fresh, using the saved copy only offline.
- **An unreadable save is kept** (as `7thMathPrep.v1.broken`) with a warning, instead of being overwritten.
- **Backup reminder** on the home screen once there's real progress, if the last backup is 3 weeks old or there's none; Settings shows the last backup's day.
- **Dark mode**: a night palette when the phone is set to dark.
- **The version shows in the footer.**
- **Up next** follows the unit worked in last.
- A Master test answered at the last second no longer fails as "out of time"; a session past midnight counts on the day it started.
- Flash card Start works for + or − with no × numbers; "Unit complete!" only when the whole unit is passed; importing the same file twice works; the integer drill no longer favours −5 and 4.
- Tidy-ups: spoken labels on the keypad's symbol keys, singular unit names in the conversion hint, and leftover code removed.
- Found and fixed while testing: the save-on-hide could write the old progress back over an import or reset during the reload; `noSave` prevents it.

## v3 — 2026-12-25
- Added the Code Compendium at `compendium/`: chapters on flash cards, multiplication practice, how questions are generated and checked, the 6th grade review, the 7th grade units and how progress is kept; every file explained; 14 live examples; screenshots with made-up sample progress; and a review list of 15 problems found (none fixed yet). It installs as its own app with a CC seal on the app's icon.
- The service worker now leaves `compendium/` to the compendium's own service worker. The app itself is otherwise unchanged.

## v2 — 2026-12-24
- Restructured for VS Code: the source now lives in `src/` as 37 script files and 8 style files, and `index.html` is built from them (`node tools/build.mjs`). Added a code map, lint, a smoke test at three widths in light and dark, and a GitHub check.
- The two scripts became one shared script with no private wrapper, so the app's functions can be reached from the browser console. The app behaves exactly as before: the full walkthrough of every lesson and fact mode, plus random-tap runs, gave identical pages and saved data on the old and new builds.
- The version now lives in one place, `VERSION` in `sw.js`.

## v1 — 2026-12-19
- First release: daily math facts with a streak, flash cards with spaced repetition, Times Table Mastery (Learn, Practice, Master), Speed Round, bonus drills, 20 sixth-grade review lessons and 32 seventh-grade lessons aligned to the Louisiana Student Standards for Mathematics, each with practice and a 5-question check, Mixed Review, progress, achievements and backup.
