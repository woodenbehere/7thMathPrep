// 7thMathPrep service worker: works offline after the first visit.
// VERSION is the one place the version lives; bump it with  node tools/version.mjs
const VERSION = "7thmathprep-v3";
const ASSETS = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // The Code Compendium next door (compendium/) has its own service worker: leave its requests alone.
  if (e.request.url.startsWith(new URL('compendium/', self.registration.scope).href)) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return res; }).catch(() => hit || caches.match('./index.html'));
    return hit || net;
  }));
});
