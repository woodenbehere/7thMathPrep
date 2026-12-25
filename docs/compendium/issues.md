All fifteen findings from the first review (version 3) were fixed in version 4: saving after every fact answer, the streak counted the moment the goal is met (lesson problems count too), the page fetched fresh so updates show at once, an unreadable save kept rather than overwritten, a backup reminder, dark mode, the version in the footer, Up next following the unit worked in last, the Master test's last-second edge, flash card Start, the "Unit complete" wording, importing the same file twice, an even integer drill, sessions past midnight, and the small code tidy-ups.

Fixing them turned up one more problem, caught by the smoke test before release: saving whenever the app is hidden would also save during the reload after an import or reset, writing the old progress back over the new. `noSave` in [[core/0210-saved-data.js]] now stops that.

New findings go below.
