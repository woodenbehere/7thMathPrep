---
title: Lessons
summary: Lesson text, the rule and example boxes, stacked fractions, data tables, tabs, answer choices, hints, solutions and the lesson list.
---
@@ ^
**Lesson text** is 17 px with generous line spacing. Two boxes recur in every Learn tab: **`rule`** (`--rulebg`, peach in light mode, with an orange left edge, bold: "Keep · Change · Flip") and **`ex`** (`--exbg`, with a teal left edge: the worked examples).

@@ ".fr {"
**Stacked fractions**: a fraction is written as `<span class="fr"><span>3</span><span>4</span></span>`, and this draws it as a small column with a line under the top number, sitting in the middle of the text line. [[fh]] writes them. `big` is the 30 px comparison line in the integer lessons ("−8 ☐ −3").

@@ "table.dt {"
**Data tables**: the x/y tables in the ratio, proportion and variable lessons, with borders in the ink colour and a shaded heading column (`--soft`), on the card colour.

@@ ".tabs {"
**Tabs**: the Learn · Practice · Check (and Learn · Practice · Master) switch, a pale track with the chosen tab raised on the card colour.

@@ ".choices {"
**Answer choices**: full-width rounded buttons. **`sel`** (picked, waiting for Check) is navy-bordered, **`right`** green, **`wrong`** red.

@@ ".hintbox {"
**The hint box** is `--hintbg` (pale yellow; dark gold in dark mode) with a dashed yellow border; **the solution box** `--exbg`, and **`solbox bad`**, used by [[submitP]] for a wrong final answer, `--badbg`.

@@ ".lesson-row {"
**The lesson list** inside a unit: a row per lesson with a round status mark (the lesson number; a green ✓ when passed; a 🔒 on `--soft` when locked), the title and a grey line of standards and scores. A locked row is faded to 55%. `badge` is the small pill for 🎯 (a perfect check) and the lesson name in Mixed Review.
