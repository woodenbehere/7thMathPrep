/* The on-screen number keypad, plus typing on a real keyboard */
let KP = { val: '', on: false, cb: null };
const dispHTML = () => `<div class="disp ph" id="kpd">?</div>`;
function padHTML(o = {}) {
  const names = { back: 'Delete', '−': 'Minus', '.': 'Decimal point', '/': 'Fraction bar', enter: 'Enter' };
  const k = (v, c = '') =>
      `<button data-act="kp" data-k="${v}" class="${c}"${names[v] ? ` aria-label="${names[v]}"` : ''}>${v === 'back' ? '⌫' : v === 'enter' ? '✓ Enter' : v}</button>`,
    blank = '<button class="blank" tabindex="-1" aria-hidden="true"></button>';
  return `<div class="kp">${k(1)}${k(2)}${k(3)}${k('back', 'fn')}${k(4)}${k(5)}${k(6)}${o.neg ? k('−', 'fn') : blank}${k(7)}${k(8)}${k(9)}${o.dot ? k('.', 'fn') : blank}${o.slash ? k('/', 'fn') : blank}${k(0)}${k('enter', 'go')}</div>`;
}
function kpStart(cb) {
  KP = { val: '', on: true, cb };
  kpShow();
}
function kpShow() {
  const d = $('#kpd');
  if (!d) return;
  d.textContent = KP.val || '?';
  d.classList.toggle('ph', !KP.val);
}
function kpPress(k) {
  if (!KP.on) return;
  let v = KP.val;
  if (k === 'back') v = v.slice(0, -1);
  else if (k === 'enter') {
    if (v && v !== '−') KP.cb(v);
    return;
  } else if (k === '−') v = v.startsWith('−') ? v.slice(1) : '−' + v;
  else if (k === '.') {
    const seg = v.split('/').pop();
    if (!seg.includes('.')) v += seg === '' || seg === '−' ? '0.' : '.';
  } else if (k === '/') {
    if (v && !v.includes('/') && /\d$/.test(v)) v += '/';
  } else if (v.replace(/[^\d]/g, '').length < 9) v += k;
  KP.val = v;
  kpShow();
}
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  const m = { Backspace: 'back', Enter: 'enter', '-': '−', '.': '.', '/': '/' };
  const k = /^\d$/.test(e.key) ? e.key : m[e.key];
  if (KP.on && k) {
    e.preventDefault();
    kpPress(k);
    return;
  }
  if (e.key === 'Enter') {
    const n = $('#pnext');
    if (n) {
      e.preventDefault();
      n.click();
    }
  }
});
