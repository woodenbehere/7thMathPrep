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
| Daily goal: 10, 20, 30 or 50 | How many facts a day keep the streak going (or half as many lesson problems) |
| Lock lessons in order | On: each lesson opens when the one before is passed. Off: everything is open, for a teacher who wants to assign a lesson |

## Backups

Progress lives only on the phone, so **Export** saves the whole record as a JSON file (`7thMathPrep-backup-2026-12-24.json`), readable in any text editor. **Import** reads one back: it checks the file has the parts every backup has, asks "Replace current progress with this backup?", then replaces the record and reloads. Loading fills in anything an older backup lacks.

**Reset all progress** asks first ("This cannot be undone") and then starts fresh.

Clearing the browser's data, or deleting the installed app on some phones, also erases the progress, so a backup now and then is worth it. Once there's real progress (100 answers), the home screen shows a **backup reminder** if there's never been a backup or the last was 3 weeks ago; **Later** quiets it for a week. Settings shows the day of the last backup.

## Installing

The page has a manifest ([[manifest.json]]) and icons, so it can be added to the home screen (iPhone: Share → Add to Home Screen; Android: ⋮ → Install app) and then opens full screen like an app, as "7thMath".

## Working offline

[[sw.js]] is a **service worker**: a small script the browser keeps running for the app, between the app and the network. On the first visit it saves the page, the manifest and the icons. After that the app opens from the saved copy at once, even with no signal, while it quietly fetches a fresh copy for next time.

The version in `sw.js` is also the saved copy's name. Each release raises it; the phone notices the changed service worker, saves the new files under the new name and deletes the old ones. The page itself is always fetched fresh when there's a connection, so an update shows on the first launch after it's published; the saved copy is only for when there's no signal. The footer shows the version, so it's easy to check.

This compendium, at `compendium/` beside the app, has its own service worker and installs as its own app, with the CC seal on the app's icon. The app's service worker leaves its pages alone.
