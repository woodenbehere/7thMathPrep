---
title: The flash card and the keypad
summary: The big card, its green and red flashes, the answer line, and the on-screen keypad.
---
@@ ^
**The flash card**: a white card with a thick border and a 54 px, extra-bold question (64 px on wider screens, from the `@media` rule in [[src/css/0080-toast-confetti-forms.css]]). Questions longer than 30 characters get the `sm` class: 22 px, left-aligned and wrapping, for the bonus drills' fractions. **`ok`** turns the card pale green (`--okbg`) with a green border, **`bad`** pale red (`--badbg`) with a red border (both deep and dark in dark mode); the colour change takes 0.15 s. Under the question, `fb` is the line for "✓ Nice!" or the correct answer.

@@ ".disp {"
**The answer line** (`disp`): what's been typed, in 34 px bold over a thick navy underline. While it's empty it shows a faint "?" (`ph`, for placeholder, coloured `--placeholder`).

@@ ".kp {"
**The keypad**: four columns, at most 420 px wide. Keys are white with a ledge shadow and drop when pressed; **Enter** (`go`) spans two columns in orange; the function keys (⌫, −, ., /) are `--soft`; `blank` keeps a missing key's space so the layout never shifts.

@@ ".topbar {"
**The bar above a session**: count on the left, timer in the middle, ✓ score on the right. The timer uses tabular figures, so the digits don't jiggle as it counts down.
