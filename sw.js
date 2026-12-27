// 7thMathPrep service worker: works offline after the first visit.
// VERSION is the one place the version lives; bump it with  node tools/version.mjs
const VERSION = "7thmathprep-v5";
/* All the Parden Web Apps share one address (woodenbehere.github.io), so they share one set of caches:
   clear only this app's own old caches, never another app's (or a compendium's). */
const OWN_CACHE = k => k.startsWith('7thmathprep-v');
const ASSETS = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => OWN_CACHE(k) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // The Code Compendium next door (compendium/) has its own service worker: leave its requests alone.
  if (e.request.url.startsWith(new URL('compendium/', self.registration.scope).href)) return;
  const keep = res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  };
  if (e.request.mode === 'navigate') {
    // The page: network first, so a new version shows on the first launch after it's published;
    // the saved copy only when there's no network.
    e.respondWith(fetch(e.request).then(keep).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html'))));
    return;
  }
  // Icons and the manifest: the saved copy at once, refreshed in the background for next time.
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(keep).catch(() => hit);
    return hit || net;
  }));
});
