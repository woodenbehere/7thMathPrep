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
**Activate**: delete every cache with an older version's name, and start handling the open pages (`clients.claim`).

@@ "self.addEventListener('fetch'"
**Every request:**

- Anything but a GET, or anything from another site, passes straight through.
- Anything under `compendium/` is left alone: this book has its own service worker, and without this line the app's would answer for the book's pages.
- Everything else, **the page included**, is "stale while revalidate": the saved copy is returned at once if there is one, while a fresh copy is fetched and saved for next time. With no saved copy, the network answers; with no network either, the saved `index.html`.

That makes the app open instantly and work offline. The cost is that after an update, the **first** launch still shows the old version and the new one appears on the next launch. See [Optimizations & corrections](#/issues).
