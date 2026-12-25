/* The fact session runner shared by flash cards, tables, speed round and drills, and its end card */
let FS = null;
function runFacts(cfg) {
  const R = { right: 0, wrong: 0, n: 0, ms: [], missed: [], timeUp: false };
  // dk: the day the session started on, so a session that runs past midnight counts on one day
  FS = { cur: null, t0: 0, busy: false, cfg, R, dk: dstr() };
  const flip = cfg.mode === 'flip';
  $('main').innerHTML = `
      <div class="topbar"><span id="rc"></span><span id="rt" class="timer"></span><span>✓ <span id="rr">0</span></span></div>
      ${cfg.total ? bar(0, 'orange') : ''}
      <div style="height:10px"></div>
      <div class="fc" id="fc"><div class="q" id="fq"></div>${flip ? '<div class="disp" id="fans" style="visibility:hidden"></div>' : dispHTML()}<div class="fb" id="fb"></div></div>
      ${cfg.hint ? '<div class="center"><button class="btn ghost" data-act="fhint">💡 Hint</button></div><div id="fh" style="margin:10px 0"></div>' : ''}
      <div id="fpad">${flip ? '' : padHTML(cfg.pad || {})}</div>`;
  if (cfg.time) {
    const end = now() + cfg.time * 1000;
    const tick = () => {
      const left = Math.max(0, Math.ceil((end - now()) / 1000));
      const el = $('#rt');
      if (el) el.textContent = '⏱ ' + left + 's';
      // once the last card is answered the session is over, even if the clock runs out in the pause after it
      if (left <= 0 && FS && !(cfg.total && R.n >= cfg.total)) {
        R.timeUp = true;
        finish();
      }
    };
    tick();
    every(tick, 250);
  }
  function next() {
    if (cfg.total && R.n >= cfg.total) return finish();
    FS.cur = cfg.next();
    FS.busy = false;
    $('#fq').innerHTML = FS.cur.q;
    $('#fc').className = 'fc';
    $('#fb').textContent = '';
    $('#fq').classList.toggle('sm', FS.cur.q.length > 30);
    if (cfg.hint) $('#fh').innerHTML = '';
    if (cfg.total) {
      $('#rc').textContent = `${R.n + 1} / ${cfg.total}`;
      $('main .bar i').style.width = (R.n / cfg.total) * 100 + '%';
    } else $('#rc').textContent = `#${R.n + 1}`;
    FS.t0 = now();
    if (flip) {
      $('#fans').style.visibility = 'hidden';
      $('#fans').innerHTML = G.n2s(FS.cur.ans);
      $('#fpad').innerHTML = '<button class="btn block" data-act="freveal">Show answer</button>';
    } else kpStart(v => submit(v));
  }
  function score(ok) {
    if (FS.busy) return;
    FS.busy = true;
    KP.on = false;
    const ms = now() - FS.t0;
    R.n++;
    R.ms.push(ms);
    if (FS.cur.key) recordFact(FS.cur.key, ok, ms, FS.dk);
    else {
      // bonus-drill cards aren't tracked facts, but they still count toward the daily goal
      const d = day(FS.dk);
      d.facts++;
      if (ok) d.right++;
    }
    bumpStreak(FS.dk);
    save();
    if (cfg.onAnswer) cfg.onAnswer(FS.cur, ok);
    if (ok) {
      R.right++;
      $('#fc').className = 'fc ok';
      $('#fb').textContent = pickOne(['✓ Nice!', '✓ Yes!', '✓ Correct!', '✓ Got it!']);
    } else {
      R.wrong++;
      R.missed.push(FS.cur);
      $('#fc').className = 'fc bad';
      $('#fb').innerHTML = `${FS.cur.q} = <b>${G.n2s(FS.cur.ans)}</b>`;
      if (navigator.vibrate) navigator.vibrate(60);
    }
    $('#rr').textContent = R.right;
    later(() => FS && next(), ok ? cfg.okPause || 380 : cfg.wrongPause || 1700);
  }
  function submit(v) {
    const u = Number(
      String(v)
        .replace('−', '-')
        .replace(/^(-?)\./, '$10.')
    );
    const a = FS.cur.ans;
    let ok;
    if (String(v).includes('/')) {
      const [n, dd] = String(v).replace('−', '-').split('/').map(Number);
      ok = Math.abs(n / dd - a) < (FS.cur.tol || 1e-6);
    } else ok = Math.abs(u - a) < (FS.cur.tol || 1e-6);
    score(ok);
  }
  function finish() {
    if (!FS) return;
    clearTimers();
    KP.on = false;
    const r = FS.R;
    FS = null;
    checkAch(); // also saves
    cfg.onEnd(r);
  }
  FS.score = score;
  FS.next = next;
  next();
}
const pickOne = a => a[Math.floor(Math.random() * a.length)];
ACTS.freveal = () => {
  if (!FS) return;
  FS.revealMs = now() - FS.t0;
  $('#fans').style.visibility = 'visible';
  $('#fpad').innerHTML =
    '<div class="row"><button class="btn ghost grow" data-act="fflip" data-ok="0">✗ Not yet</button><button class="btn teal grow" data-act="fflip" data-ok="1">✓ Knew it</button></div>';
};
ACTS.fflip = d => {
  if (!FS) return;
  FS.t0 = now() - (FS.revealMs || 0);
  FS.score(d.ok === '1');
};
ACTS.fhint = () => {
  if (FS && FS.cur && FS.cur.hint) $('#fh').innerHTML = `<div class="hintbox">${FS.cur.hint}</div>`;
};

function endCard(title, r, extra = '', again = '') {
  const avg = r.ms.length ? (r.ms.reduce((a, b) => a + b, 0) / r.ms.length / 1000).toFixed(1) : '–';
  const miss = uniqBy(r.missed, m => m.q);
  $('main').innerHTML =
    `<div class="card center"><div style="font-size:46px">${r.n && r.right / r.n >= 0.9 ? '🌟' : r.n && r.right / r.n >= 0.7 ? '👍' : '💪'}</div>
      <h2>${title}</h2><div class="big-num">${r.right} / ${r.n}</div><div class="muted">Average ${avg} s per answer${r.timeUp ? ' · Time!' : ''}</div>${extra}</div>
      ${
        miss.length
          ? `<div class="card"><b>Practice these:</b><div class="chips" style="margin-top:8px">${miss
              .slice(0, 16)
              .map(m => `<span class="chip">${m.q} = ${G.n2s(m.ans)}</span>`)
              .join('')}</div></div>`
          : ''
      }
      <div class="row">${again ? `<button class="btn alt grow" data-act="${again}">Go again</button>` : ''}<button class="btn ghost grow" data-act="back">Done</button></div>`;
  if (r.n && r.right === r.n && r.n >= 10) confetti();
}
const uniqBy = (a, f) => {
  const s = new Set();
  return a.filter(x => {
    const k = f(x);
    if (s.has(k)) return false;
    s.add(k);
    return true;
  });
};
