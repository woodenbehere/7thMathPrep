---
title: How the code is laid out
summary: One page, built from 37 script files and 8 stylesheets that run as one.
---
The app is a single web page, `index.html`, but nobody edits that file. It's **built** from the sources in `src/` by [[tools/build.mjs]].

## The folders

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: head, header, an empty main area, the tab bar. See [[src/index.template.html]]. |
| `src/css/` | Eight stylesheets, joined in number order. See [[css]]. |
| `src/js/math/` | Random numbers, fractions, formatting, problem builders, answer checking. See [[math]]. |
| `src/js/curriculum/` | The 52 lessons. See [[curriculum]]. |
| `src/js/core/` | Setup, saved progress, moving between screens. See [[core]]. |
| `src/js/facts/` | The fact engine and every fact screen. See [[facts]]. |
| `src/js/lessons/` | Lesson progress, lesson screens, the problem runner, Mixed Review. See [[lessons]]. |
| `src/js/progress/`, `home/`, `ui/`, `app/` | Achievements and the Progress screen; home; toasts and the keypad; settings and start-up. |
| `tools/` | Build, version, code map, smoke test, and this book's tools. |

## Numbered files, one shared scope

Every script file is named `NNNN-name.js`. The build joins them **in order of the number**, across all folders, into one script: `math/0010…`, `math/0020…`, `curriculum/0030…` up to `app/1210-start-up.js`. They run as if they were one file, in **one shared scope**: a function defined at the top of any file can be called from any other, with no `import`.

| Numbers | What runs there |
|---|---|
| 0010–0150 | The lesson library: helpers, the 52 lessons, answer checking, `MathGen` |
| 0200–0700 | The app's foundations: setup, saved data, fact engine, lesson progress, achievements, toasts, keypad, routing |
| 0800–1200 | The screens |
| 1210 | Start-up: draw the first screen |

The order matters for code that runs at once (start-up is last, after everything it uses) and for values made from other values (`UNITS` needs the lesson lists above it). Functions can call each other in any order, because a function only looks a name up when it runs.

The numbers go up in tens, so a new file can slot in between two others.

## Where the layout came from

The app was first written as one page with two scripts, each wrapped in its own private scope. For VS Code it was split into these files, and the two wrappers were removed so the files could share one scope. A full walk-through of every lesson and fact mode, plus long random runs, gave the same screens and the same saved data before and after. A side effect is useful: the browser console can now reach everything (`S` is the saved record, `LESSONS.g7c3.gen()` makes a percent problem), and so can this book's live examples.

**[CODEMAP.md](https://github.com/woodenbehere/7thmathprep/blob/main/CODEMAP.md)** in the repo lists every file and name with a link to its line.
