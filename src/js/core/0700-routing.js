/* Moving between screens: routes, the back button, tap handling, the header and render() */
let route = { v: 'home' };
const TOP = ['home', 'facts', 'lessons', 'progress', 'more'];
function go(v, p = {}, push = true) {
  clearTimers();
  KP.on = false;
  route = Object.assign({ v }, p);
  if (push) history.pushState(route, '');
  render();
  window.scrollTo(0, 0);
}
window.addEventListener('popstate', e => {
  clearTimers();
  KP.on = false;
  route = e.state || { v: 'home' };
  render();
});
const ACTS = {};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const f = ACTS[el.dataset.act];
  if (f) {
    e.preventDefault();
    f(el.dataset, el);
  }
});
ACTS.go = d => go(d.v, d.id !== undefined ? { id: d.id } : d.n !== undefined ? { n: +d.n } : d.k ? { k: d.k } : {});
ACTS.back = () => history.back();
ACTS.kp = d => kpPress(d.k);

function header(title) {
  const top = TOP.includes(route.v);
  $('#hdr').innerHTML =
    `${top ? '' : '<button class="back" data-act="back" aria-label="Back">‹</button>'}<h1>${title}</h1><span class="streak">🔥 ${streakNow()}</span>`;
  document.querySelectorAll('nav.tabbar button').forEach(b =>
    b.classList.toggle(
      'on',
      b.dataset.v ===
        (TOP.includes(route.v)
          ? route.v
          : {
              flashSetup: 'facts',
              flash: 'facts',
              tables: 'facts',
              table: 'facts',
              speed: 'facts',
              drill: 'facts',
              unit: 'lessons',
              lesson: 'lessons',
              review: 'lessons',
            }[route.v])
    )
  );
}
const V = {};
function render() {
  const f = V[route.v] || V.home;
  f();
}
