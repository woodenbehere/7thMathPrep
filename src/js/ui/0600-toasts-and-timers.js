/* Toasts, confetti, timers that stop when you leave a screen, progress bars and the footer */
let toastQ = [],
  toasting = false;
function toast(msg) {
  toastQ.push(msg);
  if (!toasting) nextToast();
}
function nextToast() {
  const m = toastQ.shift();
  if (!m) {
    toasting = false;
    return;
  }
  toasting = true;
  const el = $('#toast');
  el.textContent = m;
  el.classList.add('show');
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(nextToast, 350);
  }, 2200);
}
function confetti() {
  const c = document.createElement('div');
  c.className = 'confetti';
  const e = ['🎉', '⭐', '✨', '🧡', '💯', '🔢'];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('i');
    s.textContent = e[i % e.length];
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 0.5 + 's';
    c.appendChild(s);
  }
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 2600);
}
let TIMERS = [];
const later = (f, ms) => TIMERS.push(setTimeout(f, ms));
const every = (f, ms) => TIMERS.push(setInterval(f, ms));
const clearTimers = () => {
  TIMERS.forEach(t => {
    clearTimeout(t);
    clearInterval(t);
  });
  TIMERS = [];
};
const bar = (pct, cls = '') =>
  `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>`;
const footer = () =>
  `<footer class="pwa">Parden Web Apps · <a href="mailto:jdparden@gmail.com?subject=7thMathPrep">Email</a> · <a href="https://venmo.com/u/James-Parden" target="_blank" rel="noopener">Donate via Venmo</a> · v${APP_VERSION}</footer>`;
