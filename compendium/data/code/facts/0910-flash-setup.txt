/* Flash card setup: operations, numbers, style and length */
V.flashSetup = () => {
  header('Flash Cards');
  const f = S.settings.flash;
  const chip = (grp, v, lab, on) =>
    `<button class="chip ${on ? 'on' : ''}" data-act="fset" data-g="${grp}" data-v="${v}">${lab}</button>`;
  $('main').innerHTML = `
      <div class="card"><b>Operations</b><div class="chips" style="margin-top:8px">${Object.entries(OPN)
        .map(([k, s]) => chip('ops', k, s, f.ops.includes(k)))
        .join('')}</div></div>
      <div class="card"><b>Numbers for × and ÷</b><div class="chips" style="margin-top:8px">${Array.from({ length: 13 }, (_, i) => chip('nums', i, i, f.nums.includes(i))).join('')}</div>
        <div class="row" style="margin-top:10px"><button class="btn ghost" data-act="fset" data-g="all">All</button><button class="btn ghost" data-act="fset" data-g="none">None</button></div></div>
      <div class="card"><b>Style</b><div class="chips" style="margin-top:8px">${chip('mode', 'type', '⌨️ Type the answer', f.mode === 'type')}${chip('mode', 'flip', '🔄 Flip & self-check', f.mode === 'flip')}</div></div>
      <div class="card"><b>Cards</b><div class="chips" style="margin-top:8px">${[10, 20, 40, 60].map(n => chip('count', n, n, f.count === n)).join('')}</div></div>
      <button class="btn alt block" data-act="go" data-v="flash" ${f.ops.length && (f.nums.length || !f.ops.some(o => o === 'mul' || o === 'div')) ? '' : 'disabled'}>Start</button>`;
};
ACTS.fset = d => {
  const f = S.settings.flash;
  if (d.g === 'ops') {
    f.ops = f.ops.includes(d.v) ? f.ops.filter(x => x !== d.v) : [...f.ops, d.v];
  } else if (d.g === 'nums') {
    const n = +d.v;
    f.nums = f.nums.includes(n) ? f.nums.filter(x => x !== n) : [...f.nums, n].sort((a, b) => a - b);
  } else if (d.g === 'all') f.nums = Array.from({ length: 13 }, (_, i) => i);
  else if (d.g === 'none') f.nums = [];
  else if (d.g === 'mode') f.mode = d.v;
  else if (d.g === 'count') f.count = +d.v;
  save();
  render();
};
