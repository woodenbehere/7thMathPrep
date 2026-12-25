---
title: The look
summary: Graph paper, navy ink and an orange accent, with a night version for dark mode; built for phones from folded to unfolded.
---
The app looks like a math notebook: navy ink on off-white **graph paper**, white cards, and orange for the one thing to tap next.

## Colours

The palette is a set of custom properties in [[src/css/0010-colours-and-page.css]]:

| Name | Colour | Used for |
|---|---|---|
| `--ink` | navy `#1d2b4f` | text, default buttons, borders of tables and the answer line |
| `--paper` | `#fbfaf5` | the background, under the grid |
| `--accent` | orange `#ff7a1a` | the main button on each screen, the current tab, highlights |
| `--teal` | `#12a39a` | worked examples, dot plots, progress bars |
| `--green` / `--red` | `#2fa36b` / `#e5484d` | right and wrong |
| `--yellow` | `#f4c430` | hints |

The **graph paper** is two repeating 1-pixel gradients on the page background, every 22 px.

**Dark mode**: when the phone is set to dark, a second palette takes over: navy paper with a faint grid, lighter navy cards, light ink, and deep versions of the green, red, gold and teal boxes. Every rule uses the named colours, so the whole app changes at once. The multiplication grid's pastel box colours stay the same in both, with navy numbers.

!shot 390-dark-11-sample-home | Home in dark mode

## Shapes that teach

A few styles exist only for the math:

- **Stacked fractions** (`.fr`): a two-row inline column with a line under the top number, so ¾ reads as a fraction in questions, hints and solutions.
- **Data tables** (`table.dt`) for x/y tables.
- **Dot plots** drawn with plain HTML: a column of dots per value ([[src/css/0060-dot-plot.css]]).
- **The multiplication grid**: six box colours from grey to solid green ([[src/css/0050-grids-and-progress.css]]).

## Feedback

Buttons have a darker "ledge" underneath and drop 2 px when pressed. A flash card fades to pale green or pale red in 0.15 s and stays that colour until the next card. Toasts slide down from above the screen; confetti falls and spins for 1.8 s. All of it is CSS transitions and one `@keyframes`.

## Phones of every width

The main column is at most 640 px wide and centred, the header and tab bar pad themselves for the notch and the home indicator, the tile grids add columns as the screen widens, and the flash card's question grows from 54 to 64 px on screens 600 px and wider. The smoke test photographs every screen at 344 px (folded), 390 px (iPhone) and 884 px (unfolded).

!shot 884-light-12-sample-progress | The Progress screen on an unfolded phone
