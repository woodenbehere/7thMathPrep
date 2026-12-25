---
title: Colours and the page
summary: The colour palette, the font, the graph-paper background, the header, the main column and cards.
---
@@ ^
**The palette**, as custom properties on `:root`: navy ink (`--ink #1d2b4f`) and a softer navy for secondary text, warm off-white paper, white cards, a pale line colour, the orange accent (`--accent #ff7a1a`, the buttons and highlights), teal, green for right and red for wrong, yellow for hints, the faint grid colour, the card shadow and the 16 px corner radius. Then the **surfaces and states**, each named for its job: `--soft` (pale panels and inactive tabs), `--okbg` and `--badbg` (right and wrong), `--hintbg`, `--exbg` (worked examples), `--rulebg` and `--rulefg` (rule boxes and the streak badge), the see-through header and tab bar, the keypad's "?" placeholder, the button colour and its ledge, the hero card's second colour, and `--b0` (a new fact on the grid). `color-scheme: light dark` tells the browser the page handles both, so its own scrollbars and form controls match. The font is the phone's rounded system font where it has one (`ui-rounded`, SF Pro Rounded), falling back to Nunito, Segoe UI and the system font.

**Dark mode**: when the phone is set to dark, the `@media (prefers-color-scheme: dark)` block swaps in the night palette: navy paper (`#121a2e`), slightly lighter navy cards, light ink, deeper versions of every state colour (a dark green for right, a dark red for wrong, dark gold for hints), a fainter grid, and a lighter navy for buttons so white text still stands out. Orange and teal stay the same. Because every rule uses the variables, nothing else has to change.

@@ "* {"
Every box measures its size including padding and border, and the grey flash a phone draws over a tapped element is switched off (the buttons have their own pressed look).

@@ "body {"
**The graph paper**: two 1-pixel linear gradients, one across and one down, repeated every 22 px, draw the faint grid behind every screen. The bottom padding leaves room for the tab bar plus the phone's safe area (the home-indicator strip on an iPhone).

@@ "header.top {"
**The header** sticks to the top as the page scrolls, on a slightly see-through paper colour (`--headbg`) with a blur behind it, and adds the notch's safe-area height to its top padding. Its title takes the free space and cuts off with "…" rather than wrapping, so a long lesson name like "Operations with Rational Numbers" can't push the streak off the screen. The **b** in "7thMathPrep" is orange.

@@ ".back {"
**The back button**: a white rounded square with a shadow. **The streak badge**: an orange pill on a pale peach background (`--rulefg` on `--rulebg`; light orange on dark brown in dark mode).

@@ "main {"
**The main column** is at most 640 px wide and centred, so on an unfolded phone or a tablet the screens don't stretch edge to edge. Then the two heading sizes (h3 is the small upper-case section label, like "UP NEXT"), **cards** (white, rounded, shadowed, with a thin border), and the small layout helpers `row`, `grow` and `muted`.
