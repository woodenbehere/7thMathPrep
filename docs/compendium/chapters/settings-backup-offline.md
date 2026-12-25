---
title: Settings, backups and working offline
summary: The settings, moving progress to another phone, installing to the home screen, and working with no signal.
---
!shot 390-light-10-settings | Settings

## Settings

[[app/1200-settings.js]]:

| Setting | What it changes |
|---|---|
| Student name | The greeting on home (an empty name brings back the welcome card) |
| Daily fact goal: 10, 20, 30 or 50 | How many facts a day keep the streak going |
| Lock lessons in order | On: each lesson opens when the one before is passed. Off: everything is open, for a teacher who wants to assign a lesson |

## Backups

Progress lives only on the phone, so **Export** saves the whole record as a JSON file (`7thMathPrep-backup-2026-12-24.json`), readable in any text editor. **Import** reads one back: it checks the file has the parts every backup has, asks "Replace current progress with this backup?", then replaces the record and reloads. Loading fills in anything an older backup lacks.

**Reset all progress** asks first ("This cannot be undone") and then starts fresh.

Clearing the browser's data, or deleting the installed app on some phones, also erases the progress, so a backup now and then is worth it. The app doesn't remind anyone to make one.

## Installing

The page has a manifest ([[manifest.json]]) and icons, so it can be added to the home screen (iPhone: Share → Add to Home Screen; Android: ⋮ → Install app) and then opens full screen like an app, as "7thMath".

## Working offline

[[sw.js]] is a **service worker**: a small script the browser keeps running for the app, between the app and the network. On the first visit it saves the page, the manifest and the icons. After that the app opens from the saved copy at once, even with no signal, while it quietly fetches a fresh copy for next time.

The version in `sw.js` is also the saved copy's name. Each release raises it; the phone notices the changed service worker, saves the new files under the new name and deletes the old ones. Because the saved copy is shown first, an update appears on the launch **after** the one that fetched it. See [Optimizations & corrections](#/issues).

This compendium, at `compendium/` beside the app, has its own service worker and installs as its own app, with the CC seal on the app's icon. The app's service worker leaves its pages alone.
