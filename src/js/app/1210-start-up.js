/* Start-up: wire the tab bar, draw the first screen, register the service worker */
document.querySelectorAll('nav.tabbar button').forEach(b => b.addEventListener('click', () => go(b.dataset.v)));
history.replaceState(route, '');
render();
if (loadProblem) toast("⚠️ Saved progress couldn't be read. A copy was kept; import a backup to restore it.");
// save when the app is hidden (switched away from, or the phone locked), in case it's closed from there
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save();
});
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol))
  navigator.serviceWorker.register('sw.js').catch(() => {});
