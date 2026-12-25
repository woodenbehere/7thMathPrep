---
title: Toasts, confetti and timers
summary: Messages that slide down one at a time, confetti, timers that stop when you leave a screen, progress bars and the footer.
---
@@ ^
**The toast queue**: messages wait in `toastQ`, and `toasting` says whether one is showing.

@@ toast
**`toast(msg)`**: adds a message and starts showing if nothing is. Several achievements earned at once each get their turn instead of replacing each other.

@@ nextToast
**`nextToast()`**: takes the next message, puts it in the toast and slides it down (the `show` class; the slide is in [[src/css/0080-toast-confetti-forms.css]]). After 2.2 seconds it slides back up, and 0.35 s later, once it's out of sight, the next message starts. These use plain `setTimeout`, not [[later]], on purpose: a toast should finish even if the screen changes.

@@ confetti
**`confetti()`**: 26 emoji (🎉 ⭐ ✨ 🧡 💯 🔢) scattered across the width, each starting up to half a second late, falling for 1.8 s. The whole layer is removed after 2.6 s.

@@ TIMERS
**Screen timers.** Every timer a screen starts goes through **`later`** (once) or **`every`** (repeating), which note it in `TIMERS`. **`clearTimers()`** stops them all, and [[go]] calls it on every change of screen. So leaving a Speed Round halfway doesn't leave its countdown running and later finishing a session that's no longer on screen.

@@ bar
**`bar(pct, cls)`**: a progress bar's HTML, with the percentage kept between 0 and 100.

@@ footer
**`footer()`**: "Parden Web Apps · Email · Donate via Venmo · v4", at the bottom of the main screens. The email opens with the subject "7thMathPrep"; the version is [[APP_VERSION]], so it's easy to see whether a phone has the latest copy.
