/* The problem runner for practice, checks and review: show, check, hint, solution, next */
let PS = null;
function runProblems(cfg) {
  PS = { cfg, i: 0, right: 0 };
  showProblem();
}
function showProblem() {
  const c = PS.cfg,
    p = (PS.cur = c.make(PS.i));
  PS.att = 0;
  PS.done = false;
  PS.sel = null;
  const tag = p.tag ? `<span class="badge">${p.tag}</span>` : '';
  $('main').innerHTML = `
      <div class="topbar"><span>${c.mode === 'practice' ? 'Practice' : c.mode === 'check' ? 'Check' : 'Review'} ${PS.i + 1} / ${c.total}</span>${tag}<span>✓ ${PS.right}</span></div>
      ${bar((PS.i / c.total) * 100, 'orange')}<div style="height:10px"></div>
      <div class="card learn" id="pcard"><div class="pq" style="font-size:20px;line-height:1.6">${p.q}</div>
        ${p.type === 'num' ? `<div class="center">${dispHTML()}</div>` : `<div class="choices" style="margin-top:12px">${p.choices.map((ch, i) => `<button class="choice" data-act="pch" data-i="${i}">${esc(ch)}</button>`).join('')}</div>`}
        <div id="phint"></div><div id="pfb"></div></div>
      <div class="row" id="pbtns">${c.mode === 'practice' ? '<button class="btn ghost" data-act="phint">💡 Hint</button>' : ''}${p.type === 'mc' ? '<button class="btn alt grow" data-act="pcheck">Check</button>' : ''}</div>
      <div style="height:12px"></div><div id="ppad">${p.type === 'num' ? padHTML({ neg: true, dot: true, slash: true }) + '<p class="muted center">Fractions: use / (like 3/4 or −7/2)</p>' : ''}</div>`;
  if (p.type === 'num') kpStart(v => submitP(v));
  window.scrollTo(0, 0);
}
ACTS.pch = d => {
  if (!PS || PS.done) return;
  PS.sel = +d.i;
  document.querySelectorAll('.choice').forEach((b, i) => b.classList.toggle('sel', i === PS.sel));
};
ACTS.pcheck = () => {
  if (!PS || PS.done) return;
  if (PS.sel === null) return toast('Pick an answer first');
  submitP(PS.cur.choices[PS.sel]);
};
ACTS.phint = () => {
  if (PS && PS.cur) $('#phint').innerHTML = `<div class="hintbox">💡 ${PS.cur.hint}</div>`;
};
function submitP(v) {
  const p = PS.cur,
    c = PS.cfg;
  if (PS.done) return;
  const r = G.check(p, v);
  if (r.invalid) {
    toast('Type a number, like 12, −3.5, or 3/4');
    return;
  }
  const mark = () => {
    if (p.type === 'mc')
      document.querySelectorAll('.choice').forEach((b, i) => {
        if (p.choices[i] === p.a) b.classList.add('right');
        else if (b.classList.contains('sel')) b.classList.add('wrong');
      });
  };
  if (r.ok) {
    if (PS.att === 0) PS.right++;
    S.totals.problems++;
    S.totals.problemsRight++;
    day().problems++;
    PS.done = true;
    KP.on = false;
    mark();
    $('#pcard').style.borderColor = 'var(--green)';
    $('#pfb').innerHTML =
      `<div class="solbox"><b>✅ ${r.note || pickOne(['Correct!', 'Nice work!', 'Exactly right!', 'You got it!'])}</b><div style="margin-top:4px">${p.sol}</div></div>`;
    nextBtn();
  } else {
    PS.att++;
    if (c.mode === 'practice' && PS.att === 1) {
      if (navigator.vibrate) navigator.vibrate(60);
      $('#pfb').innerHTML = `<div class="hintbox"><b>❌ Not quite — try again.</b><br>💡 ${p.hint}</div>`;
      if (p.type === 'num') {
        KP.val = '';
        kpShow();
      } else
        document.querySelectorAll('.choice.sel').forEach(b => {
          b.classList.add('wrong');
          b.classList.remove('sel');
          PS.sel = null;
        });
      return;
    }
    S.totals.problems++;
    day().problems++;
    PS.done = true;
    KP.on = false;
    mark();
    $('#pcard').style.borderColor = 'var(--red)';
    $('#pfb').innerHTML =
      `<div class="solbox bad"><b>❌ The answer is ${G.show(p.a)}</b><div style="margin-top:4px">${p.sol}</div></div>`;
    nextBtn();
  }
  bumpStreak(); // lesson problems count toward the daily goal too
  save();
}
function nextBtn() {
  $('#pbtns').innerHTML =
    `<button class="btn alt block" id="pnext" data-act="pnext">${PS.i + 1 >= PS.cfg.total ? 'Finish' : 'Next →'}</button>`;
  $('#ppad').innerHTML = '';
}
ACTS.pnext = () => {
  if (!PS) return;
  PS.i++;
  if (PS.i >= PS.cfg.total) {
    const r = { right: PS.right, total: PS.cfg.total },
      cb = PS.cfg.onEnd;
    PS = null;
    cb(r);
    window.scrollTo(0, 0);
  } else showProblem();
};
