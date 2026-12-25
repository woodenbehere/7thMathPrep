---
title: The keypad
summary: The on-screen number keypad used by every fact and lesson, and typing on a real keyboard.
---
Every answer in the app is typed here, never in a text box, so the phone's own keyboard never pops up and covers the question.

@@ ^
**`KP`**: the keypad's state: what's typed so far (`val`), whether it's taking keys (`on`), and what to do on Enter (`cb`). There's only ever one keypad on screen. **`dispHTML()`** is the answer line with its grey "?".

@@ padHTML
**`padHTML(o)`**: the keys, four across: 1 2 3 ⌫ / 4 5 6 − / 7 8 9 . / slash 0 Enter. The −, . and / keys only appear when asked for (`neg`, `dot`, `slash`); otherwise an invisible blank button keeps the grid the same shape (and is hidden from screen readers). Keys whose symbol a screen reader can't say well get a spoken name: ⌫ is "Delete", − "Minus", . "Decimal point", / "Fraction bar". Flash cards use the plain pad; lessons use all three extras.

@@ kpStart
**`kpStart(cb)`**: clears the line and starts taking keys. **`kpShow()`** puts the typed text (or "?") on the answer line.

@@ kpPress
**`kpPress(k)`**, the rules for each key:

- **⌫** removes the last character.
- **Enter** sends what's typed to `cb`, unless it's empty or just a minus sign.
- **−** toggles a minus sign at the front, at any point while typing: one tap makes the number negative, another makes it positive again.
- **.** adds a decimal point only if the current number doesn't have one, and writes "0." if nothing's been typed (so `.5` becomes `0.5`).
- **/** only after a digit, and only once, so `3/4` can be typed but not `3//` or `/4`.
- **Digits** up to 9 of them.

@@ "document.addEventListener('keydown'"
**A real keyboard** (a laptop, or a tablet with a keyboard): digits, Backspace, Enter, the hyphen (as −), "." and "/" go to the keypad. Typing in a text box (the name) is left alone. When the keypad isn't taking keys and a **Next →** button is showing, Enter presses it, so a whole lesson can be done from the keyboard.
