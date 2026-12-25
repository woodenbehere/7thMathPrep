# 7thMathPrep — working notes

The app's source is `src/` (see CODEMAP.md). `index.html` is built from it; **never edit index.html by hand** — a hand edit is overwritten by the next build, and CI fails while index.html and src/ disagree.

## Releasing a change

1. Edit `src/`. Lesson wording and problem generators are in `src/js/curriculum/`; shared math helpers and answer checking in `src/js/math/`. New files: `src/js/<folder>/NNNN-name.js`, numbered to run in the right place, starting with a one-line `/* title */` comment.
2. `node tools/version.mjs` bumps `VERSION` in `sw.js` (also the offline cache name, so installed copies update) and rebuilds.
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/build.mjs --check`, `node tools/smoke.mjs` (all must pass), then look at the screenshots in `smoke-out/`.
4. **Update the Code Compendium** (`compendium/`, explanations in `docs/compendium/`). It must match every change:
   - `node tools/compendium.mjs --status` lists files with no explanation and explanations whose code changed.
   - Re-read each stale block's code, rewrite the explanation in `docs/compendium/files/<path>.md` where it's no longer true, then `node tools/compendium.mjs --accept=<path>`. Never accept without re-reading.
   - New files get a new explanation file (and a place in `docs/compendium/book.json` if they're in a new folder); a removed function's block is removed.
   - Chapters and live examples (```try blocks) that describe changed behaviour are updated too; `node tools/try-check.js` runs them all. Examples that load the lessons send tables with `showTable` (the app's own `table` helper takes that name).
   - Fixed items come off `docs/compendium/issues.md`; new findings go on.
   - Screenshots: `node tools/smoke.mjs --out=/tmp/smk`, `python3 tools/compendium-shots.py /tmp/smk`, then delete `compendium/img/390-dark-*.webp` (the app has one look, so they duplicate the light ones) and caption new shots in `docs/compendium/shots.json`.
   - `node tools/compendium.mjs` to rebuild; `--check` must pass (CI runs it).
5. Add a section to `CHANGELOG.md`.
6. Commit and push to `main`. CI runs the build check, the compendium check, lint, the smoke test and the live examples.
