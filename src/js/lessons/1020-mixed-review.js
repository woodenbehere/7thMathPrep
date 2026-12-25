/* Mixed Review: 15 questions from passed lessons, and the score history */
V.review = () => {
  header('Mixed Review');
  const pool = allLessons().filter(l => passed(l.id));
  const hist = S.reviews.slice(-6).reverse();
  $('main').innerHTML =
    `<div class="card"><b>LEAP-style mixed review</b><p>15 questions pulled at random from every lesson you've passed. No hints, one try each — just like test day.</p>
      ${pool.length < 3 ? `<p class="muted">Pass at least 3 lessons to unlock. (${pool.length} so far)</p>` : `<p class="muted">Drawing from ${pool.length} lesson${pool.length > 1 ? 's' : ''}.</p>`}</div>
      <button class="btn alt block" data-act="revgo" ${pool.length < 3 ? 'disabled' : ''}>Start review</button>
      ${hist.length ? `<h3>Recent scores</h3><div class="card">${hist.map(h => `<div class="row" style="padding:6px 0"><span class="grow">${h.date}</span><b>${h.right}/${h.n} (${h.pct}%)</b></div>`).join('')}</div>` : ''}${footer()}`;
};
ACTS.revgo = () => {
  const pool = G.shuffle(allLessons().filter(l => passed(l.id)));
  const picks = Array.from({ length: 15 }, (_, i) => pool[i % pool.length]);
  runProblems({
    total: 15,
    mode: 'review',
    make: i => Object.assign(picks[i].gen(), { tag: picks[i].t }),
    onEnd: r => {
      const pct = Math.round((r.right / 15) * 100);
      S.reviews.push({ date: dstr(), right: r.right, n: 15, pct });
      save();
      checkAch();
      $('main').innerHTML =
        `<div class="card center"><div style="font-size:46px">${pct >= 90 ? '🏆' : pct >= 70 ? '👍' : '💪'}</div><h2>Review complete</h2><div class="big-num">${pct}%</div><div class="muted">${r.right} of 15 correct</div></div><div class="row"><button class="btn alt grow" data-act="revgo">Another review</button><button class="btn ghost grow" data-act="go" data-v="home">Home</button></div>`;
      if (pct >= 90) confetti();
    },
  });
};
