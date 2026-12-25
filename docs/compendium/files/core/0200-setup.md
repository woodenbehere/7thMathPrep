---
title: Setup
summary: The lesson library as G, the storage key, and helpers for finding elements, escaping text, dates and timing.
---
@@ ^
**`G`** is the lesson library, [[MathGen]], under a short name. The screens call `G.check`, `G.show`, `G.shuffle` and friends.

@@ KEY
**`KEY`**: the name the progress is saved under in the browser's storage, `7thMathPrep.v1`. The `v1` leaves room for a future, differently shaped record. **`APP_VERSION`** is the app's version number: the build puts in the number from `VERSION` in [[sw.js]], and the footer shows it.

@@ $
**`$(s)`**: the first element matching a CSS selector, `$('#fq')`.

@@ esc
**`esc(s)`**: makes text safe to put into HTML by turning `& < > " '` into their codes. Used for the student's name, which comes from a text box: a name like `<b>` shows as typed rather than turning the page bold.

@@ dstr
**`dstr(d)`**: a date as a **day key**, `2026-12-24`, in the phone's own time zone (it reads `getFullYear`, `getMonth` and `getDate`, which are local). Keys like this sort as text in date order, and they're what [[S]]`.days` and the streak are keyed by.

@@ yday
**`yday()`**: yesterday's key. `setDate(getDate() − 1)` handles month and year ends (1 January → 31 December).

@@ now
**`now()`**: milliseconds from a steady clock (`performance.now`), for timing answers. Unlike `Date.now()`, it doesn't jump if the phone's clock is changed mid-session.
