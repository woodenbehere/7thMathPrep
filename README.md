# 7thMathPrep

7th grade math practice for the phone, aligned to the Louisiana Student Standards for Mathematics: daily math facts with a streak, flash cards that bring back missed facts, Times Table Mastery (Learn, Practice, Master for 0–12), a Speed Round and bonus drills, 20 sixth-grade review lessons and 32 seventh-grade lessons (each with an explanation, practice with hints, and a 5-question check), a LEAP-style Mixed Review, progress and achievements. Progress stays on the device (with a backup reminder); it works offline, follows the phone's dark mode, and installs to the home screen.

Use it: https://woodenbehere.github.io/7thmathprep/

Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/7thmathprep/compendium/ explains every line of the code, with live examples you can edit and run (how questions are generated, how flash cards pick the next fact, how answers are checked). It installs as its own app (the app's icon with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head, header, main area and tab bar
  css/NNNN-name.css        the styles, one file per part of the page
  js/math/                 random numbers, fractions, formatting, problem builders, answer checking
  js/curriculum/           the 52 lessons: explanation + problem generator for each, and the unit list
  js/core/                 setup, saved progress and streak, moving between screens
  js/facts/                the fact engine (spaced repetition), flash cards, times tables, speed round, drills
  js/lessons/              lesson progress and unlocking, lesson screens, problem runner, mixed review
  js/progress/             achievements and the progress screen
  js/ui/                   toasts, confetti, timers, the number keypad
  js/home/                 the home screen
  js/app/                  settings, backup, start-up
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a screen in `facts/` can call a helper in `ui/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/version.mjs` | Bump the version (in `sw.js`) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark and walk through it |
| `node tools/compendium.mjs` | Build the Code Compendium (`--status`, `--check`, `--accept=<path>`) |
| `node tools/try-check.js` | Run every live example in the compendium |

Tools needed: Node 18+ and `npm i --no-save esbuild eslint prettier playwright-core acorn`, plus Chrome for the smoke test.

### Where to change things

| To change… | Edit |
|---|---|
| A lesson's explanation, problems, hints or solutions | `src/js/curriculum/` (one file per unit) |
| Which units and lessons exist, and their order | `src/js/curriculum/0140-units.js` |
| How typed answers are checked (fractions, rounding) | `src/js/math/0150-answer-checking.js` |
| How often missed facts come back | `pickFact` and `recordFact` in `src/js/facts/0300-fact-engine.js` |
| Times-table pass marks and tips | `src/js/facts/0940-times-tables.js` |
| Achievements | `src/js/progress/0500-achievements.js` |
| Colours | `src/css/0010-colours-and-page.css` (`:root`) |

### Releasing a change

See CLAUDE.md: edit `src/`, `node tools/version.mjs`, run the checks, update CHANGELOG.md, push.
