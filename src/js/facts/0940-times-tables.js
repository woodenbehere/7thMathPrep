/* Times Table Mastery: the 13 tables, Learn, Practice and Master */
const TIPS = [
  'Anything times 0 is 0.',
  'Anything times 1 is itself.',
  'Times 2 means double it.',
  'Times 3: double it, then add one more group. (3 × 7 = 14 + 7 = 21)',
  'Times 4: double, then double again. (4 × 7 → 14 → 28)',
  "Times 5 always ends in 0 or 5. It's half of times 10. (5 × 8 = 80 ÷ 2 = 40)",
  'Times 6: times 5, plus one more group. (6 × 7 = 35 + 7 = 42) With an even number, the answer ends in that number: 6 × 4 = 24, 6 × 8 = 48.',
  'Times 7: 7 × 7 = 49, and "5, 6, 7, 8": 56 = 7 × 8. Or do 5× plus 2×. (7 × 6 = 30 + 12 = 42)',
  'Times 8: double three times. (8 × 6 → 12 → 24 → 48)',
  'Times 9: the tens digit is one less than the number, and the digits add to 9. (9 × 7 = 63, 6 + 3 = 9) Or 10× minus one group.',
  'Times 10: put a zero on the end.',
  'Times 11: up to 9, repeat the digit (11 × 4 = 44). 11 × 10 = 110, 11 × 11 = 121, 11 × 12 = 132.',
  'Times 12: times 10 plus times 2. (12 × 7 = 70 + 14 = 84)',
];
V.tables = () => {
  header('Times Tables');
  $('main').innerHTML =
    `<div class="card muted">For each table: <b>📖 Learn</b> it, <b>✏️ Practice</b> it (12 of 13 right), then <b>🏁 Master</b> it (18 of 20 right in 60 seconds).</div>
      <div class="tgrid">${Array.from({ length: 13 }, (_, n) => {
        const t = tableState(n);
        return `<div class="ttile ${t.m ? 'm' : ''}" data-act="go" data-v="table" data-n="${n}"><div class="n">×${n}</div><div class="dots">${t.l ? '📖' : '○'}${t.p ? '✏️' : '○'}${t.m ? '🏁' : '○'}</div></div>`;
      }).join('')}</div>
      <div style="height:14px"></div><button class="btn block" data-act="go" data-v="speed">⚡ Speed Round</button>${footer()}`;
};
V.table = () => {
  const n = route.n,
    t = tableState(n),
    tab = route.tab || 'learn';
  header(`× ${n} Table`);
  const tabs = `<div class="tabs">${[
    ['learn', '📖 Learn'],
    ['practice', '✏️ Practice'],
    ['master', '🏁 Master'],
  ]
    .map(
      ([k, l]) =>
        `<button class="${tab === k ? 'on' : ''}" data-act="ttab" data-t="${k}">${l}${t[k[0]] ? ' ✓' : ''}</button>`
    )
    .join('')}</div>`;
  if (tab === 'learn') {
    $('main').innerHTML =
      `${tabs}<div class="card"><div class="rule">💡 ${TIPS[n]}</div><div class="tlist">${Array.from({ length: 13 }, (_, k) => `<div>${n} × ${k} = <span style="color:var(--accent)">${n * k}</span></div>`).join('')}</div>
        <div class="muted">Say each one out loud. Cover the answers and quiz yourself. Notice the pattern: each answer is ${n} more than the one before it.</div></div>
        <button class="btn alt block" data-act="tlearned">${t.l ? '✓ Studied — go to Practice' : 'I studied it → Practice'}</button>`;
  } else if (tab === 'practice') {
    $('main').innerHTML =
      `${tabs}<div class="card">All 13 facts in the × ${n} table, in random order. No timer. Use 💡 Hint if you're stuck. Get <b>12 of 13</b> right to pass.</div><button class="btn alt block" data-act="tstart" data-m="practice">Start practice</button>`;
  } else {
    $('main').innerHTML =
      `${tabs}<div class="card">20 facts from the × ${n} table. Get <b>18 or more right</b> before the <b>60-second</b> timer runs out to master it.${t.p ? '' : '<p class="muted">Tip: pass Practice first.</p>'}</div><button class="btn alt block" data-act="tstart" data-m="master">Start mastery test</button>`;
  }
};
ACTS.ttab = d => {
  route.tab = d.t;
  history.replaceState(route, '');
  render();
};
ACTS.tlearned = () => {
  tableState(route.n).l = true;
  save();
  route.tab = 'practice';
  history.replaceState(route, '');
  render();
};
function tableFact(n, k) {
  const flipped = Math.random() < 0.5;
  const a = flipped ? k : n,
    b = flipped ? n : k;
  return {
    key: `mul:${a}:${b}`,
    q: `${a} × ${b}`,
    ans: a * b,
    hint:
      n === 0 || k === 0
        ? 'Anything times 0 is 0.'
        : `Count by ${n}s ${k} times: ${Array.from({ length: k - 1 }, (_, i) => n * (i + 1))
            .concat('…?')
            .join(', ')}`,
  };
}
ACTS.tstart = d => {
  const n = route.n;
  if (d.m === 'practice') {
    const order = G.shuffle(Array.from({ length: 13 }, (_, i) => i));
    let i = 0;
    runFacts({
      total: 13,
      mode: 'type',
      hint: true,
      next: () => tableFact(n, order[i++]),
      onEnd: r => {
        const ok = r.right >= 12;
        if (ok) {
          tableState(n).p = true;
          save();
          confetti();
        }
        endCard(
          ok ? `× ${n} practice passed!` : 'Keep practicing',
          r,
          ok ? '<p>Next: try the 🏁 Master test.</p>' : '<p class="muted">You need 12 of 13. You\'ve got this!</p>',
          'tagain'
        );
        checkAch();
      },
    });
  } else {
    let last = -1;
    runFacts({
      total: 20,
      time: 60,
      mode: 'type',
      okPause: 200,
      wrongPause: 900,
      next: () => {
        let k;
        do {
          k = G.R(0, 12);
        } while (k === last);
        last = k;
        return tableFact(n, k);
      },
      onEnd: r => {
        const ok = r.right >= 18 && !r.timeUp;
        if (ok) {
          const t = tableState(n);
          t.m = true;
          t.p = true;
          t.l = true;
          for (let k = 0; k <= 12; k++)
            [`mul:${n}:${k}`, `mul:${k}:${n}`].forEach(key => {
              const f = S.facts[key] || (S.facts[key] = { b: 0, n: 0, r: 0 });
              f.b = Math.max(f.b, 4);
            });
          save();
        }
        endCard(
          ok ? `🏁 × ${n} MASTERED!` : r.timeUp ? 'Time ran out!' : 'Almost!',
          r,
          ok ? '' : '<p class="muted">Need 18 of 20 within 60 seconds.</p>',
          'tagain'
        );
        checkAch();
        if (ok) confetti();
      },
    });
  }
};
ACTS.tagain = () => render();
