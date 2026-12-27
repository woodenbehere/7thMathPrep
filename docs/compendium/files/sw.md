---
title: The service worker
summary: Saves the app for offline use, clears out old versions, and leaves the compendium alone.
---
See [[settings-backup-offline|Settings, backups and working offline]].

@@ ^
**`VERSION`** is the app's version and also the name of its cache. It's the one place the version is written; [[tools/version.mjs]] raises it. A new name is what tells a phone there's a new version. **`ASSETS`** is what's saved when the app is first opened: the page, the manifest and three icons.

@@ "self.addEventListener('install'"
**Install**: save the assets, then take over at once (`skipWaiting`) rather than waiting for every open copy of the app to close.

@@ "self.addEventListener('activate'"
**Activate**: delete this app's own older caches (names starting `7thmathprep-v`, checked by **`OWN_CACHE`**), and take charge of open pages straight away (`clients.claim`). All the Parden Web Apps share one address, `woodenbehere.github.io`, and so one set of caches; clearing only its own means an update to this app no longer deletes the other apps' offline copies, or the Code Compendium's.

@@ "self.addEventListener('fetch'"
**Every request:**

- Anything but a GET, or anything from another site, passes straight through.
- Anything under `compendium/` is left alone: this book has its own service worker, and without this line the app's would answer for the book's pages.
- **`keep`** saves a good response in the cache for later.
- **The page** (a navigation) is **network first**: fetched fresh and saved, so a new version shows on the first launch after it's published. Only with no network is the saved copy used (or the saved `index.html`), which is what makes the app work offline.
- **Everything else** (icons, the manifest) is "stale while revalidate": the saved copy is returned at once, and a fresh copy is fetched and saved for next time.
