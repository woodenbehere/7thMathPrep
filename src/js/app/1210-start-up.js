/* Start-up: wire the tab bar, draw the first screen, register the service worker */
document.querySelectorAll('nav.tabbar button').forEach(b => b.addEventListener('click', () => go(b.dataset.v)));
history.replaceState(route, '');
render();
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol))
  navigator.serviceWorker.register('sw.js').catch(() => {});
