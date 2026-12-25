# 7thMathPrep — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Edit `src/`. Lesson wording and problem generators are in `src/js/curriculum/`; shared math helpers and answer checking in `src/js/math/`. New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
2. `node tools/version.mjs` bumps `VERSION` in `sw.js` (also the offline cache name, so installed copies update) and rebuilds.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
4. Add a section to `CHANGELOG.md`.
5. Commit and push to `main`. CI runs the build check, lint and the smoke test.
