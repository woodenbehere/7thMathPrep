---
title: Moving between screens
summary: The current screen, the back button, one tap handler for the whole app, the header and render().
---
The chapter [[screens-and-taps|Screens and taps]] explains the pattern.

@@ ^
**`route`**: which screen is showing (`v`) and anything it needs (`id` of a lesson or unit, `n` of a times table, `k` of a drill, `tab`, `preset`). **`TOP`**: the five tab screens, which have no back button.

@@ go
**`go(v, p)`**: open a screen. It stops the old screen's timers ([[clearTimers]]) and its keypad, sets the route, adds it to the browser's history, draws it and scrolls to the top.

@@ "window.addEventListener('popstate'"
**Back**: the phone's back gesture, the browser's back button, or the ‹ in the header (which calls `history.back()`). The browser hands back the route saved by `go`, and the screen is drawn again from it. So back always works the same way, whichever back you use.

@@ ACTS
**`ACTS`**: every action a tap can trigger, by name. Buttons don't get their own click handlers; they carry `data-act="name"` (and any details in other `data-` attributes), and **one** click listener for the whole page finds the nearest such element and calls its action with those details. Because screens are redrawn all the time, this saves re-attaching handlers after every redraw.

@@ "ACTS.go = d =>"
**`go`** from a button: `data-v` is the screen, with a lesson or unit `data-id`, a table `data-n` or a drill `data-k`. **`back`** goes back; **`kp`** is a keypad key.

@@ header
**`header(title)`**: draws the header (‹ on screens that aren't tabs, the title, the 🔥 streak) and lights the right tab: the screen's own tab, or for a screen inside one (a lesson, a times table) the tab it belongs to.

@@ V
**`V`**: every screen's drawing function, by name. **`render()`** draws the current route's screen (home if the name is unknown).
