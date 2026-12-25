---
title: The build and the tools
summary: How index.html is built, how the version works, and the checks that run before and after every push.
---
## Building

```
node tools/build.mjs          index.html, minified, names kept
node tools/build.mjs --dev    unminified, for debugging
node tools/build.mjs --check  exit with an error if index.html isn't up to date
```

[[tools/build.mjs]] takes [[src/index.template.html]], puts the joined stylesheets where `/*@@CSS@@*/` is and the joined scripts where `/*@@JS@@*/` is, and minifies both with esbuild: spaces, line breaks and comments go, but every name stays, so the browser console can still reach the app's functions.

## The version

The version lives in one place: `VERSION = "7thmathprep-v3"` in [[sw.js]]. It's also the name of the offline cache, so raising it is what makes installed copies fetch the new app. `node tools/version.mjs` raises it and rebuilds.

## The checks

| Command | What it checks |
|---|---|
| `npx eslint src/js` | Names used but never defined, duplicate keys, and similar slips. [[eslint.config.mjs]] tells it every top-level name from every file is defined, from the list [[tools/codemap.mjs]] writes. |
| `node tools/codemap.mjs` | Rewrites CODEMAP.md and that list of names. |
| `node tools/smoke.mjs` | [[tools/smoke.mjs]] opens the built app in headless Chrome at 344, 390 and 884 px, light and dark, walks through daily facts, a times table, a lesson, progress and settings, and loads made-up sample progress for the screenshots in this book. Any script error fails it. |
| `node tools/compendium.mjs --check` | This book is up to date, and no explanation is out of date with its code. |
| `node tools/try-check.js` | Every live example in this book runs. |

On every push, GitHub runs all of them ([[.github/workflows/check.yml]]), and a red ✗ appears beside the commit if any fails.

## Proving a restructure changed nothing

When the app was split into files, the proof that nothing changed came in two parts. The split itself was checked by minifying the old script and the new build the same way and comparing them: identical. The step before it, removing the two private wrappers, can't be proven that way, since the code itself changes. So both versions were driven side by side in a browser with the same fake clock, the same random numbers and the same taps: a scripted walk through every one of the 52 lessons and every fact mode, plus thousands of random taps. The whole page and the saved data were compared after every step. They matched everywhere.

## This book

`node tools/compendium.mjs` builds this compendium from the explanations in `docs/compendium/` and the app's source. Each explanation block is fingerprinted with the code it explains; when that code changes, the block shows **needs review** until it's re-read and accepted. [[tools/compendium.mjs]], [[tools/tries.mjs]] and [[tools/try-check.js]] have their own pages.
