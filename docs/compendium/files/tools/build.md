---
title: The build
summary: Joins src/ into index.html, minified, with every name kept.
---
See [[build-and-tools|The build and the tools]].

@@ ^
The comment lists what goes in and how to run it: plain, `--dev` (unminified), `--check` (for CI) and `--out=FILE`. **`ROOT`** is the repo folder, found from this file's own location, so the build works from any folder.

@@ "export function numbered("
**`numbered(dir, ext)`**: every `NNNN-name` file under a folder and its subfolders, sorted by number. Two files with the same number would make the order ambiguous, so that's an error. **`jsFiles`** and **`cssFiles`** use it. The number, not the folder, decides the order: `math/0150-answer-checking.js` runs after `curriculum/0140-units.js`.

@@ "export function version("
**`version()`** reads the number from `VERSION = "7thmathprep-vN"` in `sw.js`. **`sources()`** reads the template, joins the stylesheets and the scripts, and puts the version in wherever `@@VERSION@@` appears. (7thMathPrep doesn't show its version on screen, so today nothing uses that marker; see [Optimizations & corrections](#/issues).)

@@ "async function esbuild()"
**Minifying.** `esbuild()` finds the esbuild package (installed for the project, or wherever the environment keeps it). **`minify(js, css)`** removes spaces, line breaks and comments, and shortens syntax, but keeps every name, so the browser console can still reach `S`, `go` or `pickFact`. The script is wrapped in an arrow function only while esbuild works on it (so it's treated as one block of code) and unwrapped afterwards, so the names stay global. A space Prettier adds after a custom property's colon (`--ink: #1d2b4f`) means nothing, and is dropped. Without esbuild, it writes the page unminified rather than failing.

@@ "export const page ="
**`page(S, js, css)`**: the template with the stylesheet and script put in. The replacement is given as a function, so a `$` in the code (the app has a helper called `$`) isn't read as a special replacement pattern.

@@ "async function main("
**`main()`**: with `--check`, builds in memory and compares with `index.html` (accepting either the minified or the `--dev` form), exiting with an error if they differ. That's how the GitHub check catches a hand edit to `index.html`. Otherwise it writes `index.html` and says how big it is and how many files went in.

@@ "if (process.argv[1]"
Runs `main()` only when the file is started as a command. Other tools (`version.mjs`, `smoke.mjs`, `compendium.mjs`) import `ROOT`, `jsFiles` and `version` from it without building.
