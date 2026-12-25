# Changelog

## v3 — 2026-12-25
- Added the Code Compendium at `compendium/`: chapters on flash cards, multiplication practice, how questions are generated and checked, the 6th grade review, the 7th grade units and how progress is kept; every file explained; 14 live examples; screenshots with made-up sample progress; and a review list of 15 problems found (none fixed yet). It installs as its own app with a CC seal on the app's icon.
- The service worker now leaves `compendium/` to the compendium's own service worker. The app itself is otherwise unchanged.

## v2 — 2026-12-24
- Restructured for VS Code: the source now lives in `src/` as 37 script files and 8 style files, and `index.html` is built from them (`node tools/build.mjs`). Added a code map, lint, a smoke test at three widths in light and dark, and a GitHub check.
- The two scripts became one shared script with no private wrapper, so the app's functions can be reached from the browser console. The app behaves exactly as before: the full walkthrough of every lesson and fact mode, plus random-tap runs, gave identical pages and saved data on the old and new builds.
- The version now lives in one place, `VERSION` in `sw.js`.

## v1 — 2026-12-19
- First release: daily math facts with a streak, flash cards with spaced repetition, Times Table Mastery (Learn, Practice, Master), Speed Round, bonus drills, 20 sixth-grade review lessons and 32 seventh-grade lessons aligned to the Louisiana Student Standards for Mathematics, each with practice and a 5-question check, Mixed Review, progress, achievements and backup.
