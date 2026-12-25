---
title: Flash card setup
summary: Choosing operations, numbers, the card style and how many cards.
shots: 390-light-4-flash-setup
---
@@ ^
**`V.flashSetup`**: four cards of chips, each showing the saved choice:

- **Operations**: + − × ÷, any combination.
- **Numbers for × and ÷**: 0 to 12, with All and None.
- **Style**: type the answer, or flip the card and say whether you knew it.
- **Cards**: 10, 20, 40 or 60.

**Start** is disabled only when there'd be nothing to practise: when [[factList]] for the chosen operations and numbers is empty. So + with no numbers chosen is fine (+ uses all of 0 to 12), but × alone with no numbers isn't.

@@ "ACTS.fset = d => {"
**A chip tap** turns an operation or a number on or off (numbers are kept in order), sets all or none, or sets the style or the count. Every change is saved at once, so the next session starts with the same choices, and the screen is drawn again.
