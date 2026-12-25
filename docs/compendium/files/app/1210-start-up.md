---
title: Start-up
summary: Wires the tab bar, draws the first screen, and registers the service worker.
---
These lines run last, once everything above them is defined.

@@ ^
**The tab bar**: each tab opens its screen with [[go]].

@@ "history.replaceState(route, '');"
Saves the starting route (home) in the history entry the page opened with, so Back from the first screen opened returns to home.

@@ "render();"
Draws the home screen. If the saved progress couldn't be read ([[loadProblem]]), a toast says so and suggests importing a backup.

**Saving when hidden**: when the app goes into the background (another app opened, the phone locked), it saves, in case it's closed from there. Answers are already saved as they're given; this catches anything else in memory.

@@ "if ('serviceWorker' in navigator"
**Registers the service worker** ([[sw.js]]), which saves the app for offline use, but only when the page comes from a web address (not opened as a local file, where service workers aren't allowed). A failure is ignored: the app works without it, just not offline.
