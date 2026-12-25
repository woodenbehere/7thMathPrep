---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-11-sample-home
---
This compendium is a companion to **7thMathPrep**. It holds every line of the app's code and explains what it does, from the first flash card of the day to the last question of a Mixed Review.

It's built from the app's own source files each time the app is released, so the code you read here is always the code that's running on the phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | Setup, moving between screens, toasts and timers, and the number keypad. |
| ✖️ **Math facts** | Flash cards that bring missed facts back, and multiplication practice from Learn to Master. |
| 📚 **Lessons** | How questions are generated and checked, the 6th grade review, the 7th grade units, and practice, checks and review. |
| ⭐ **Progress** | How progress is kept: the saved record, the streak, unlocking, achievements, and the screens that show them. |
| ⚙️ **Around the app** | Settings, backups, installing and working offline. |
| 🎨 **The look** | The graph-paper look and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `pickFact` anywhere to see where it's defined and who uses it. The list of a file's functions (the ☰ button above the code) jumps straight to one.

Screenshots taken by the smoke test sit beside the code that draws them. The ones of a "well-used" app show **made-up sample progress** for a student called Avery, about three weeks in; none of it is anyone's real data.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number or a step, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release (the names link to it). **Below `Try it`** is a little code that uses it and shows the result: a table, a drawing, a chart or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists every example and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or any saved progress, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.
- **`self.table(…)`** shows a table. It's written with `self.` because the app has its own `table` helper (for the x/y tables in lessons), which would otherwise answer to the plain name. Examples that load the lessons themselves use a one-line `showTable` helper instead, for the same reason.

Here is one to start with: the little function that writes every algebra expression in the lessons, so "1x" and "+ −5" never appear.

```try
id: first-edit
title: Your first edit: writing 3x − 5 properly
kind: logic
show: term, lin
ideas: Use a hyphen instead of the real minus sign: change `M` to `'-'` in lin, and see how much narrower it looks | Make lin write "+ −5" the naive way: replace the whole `if (c > 0) … else if (c < 0) …` with `s += ' + ' + c;` | Call `lin(2, 7, 'y')` to see the variable change
---
const cases = [[3, 5], [3, -5], [1, 0], [-1, 4], [0, -6], [-2, -9]];
self.table(cases.map(([k, c]) => [k, c, lin(k, c)]), ['k', 'c', 'lin(k, c)']);
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **Optimizations & corrections** lists problems and ideas found while writing this book, and some found by the build. The first fifteen found have been fixed (version 4); new findings go there.
