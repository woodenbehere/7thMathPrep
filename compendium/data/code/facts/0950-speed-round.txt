/* The 60-second Speed Round */
V.speed = () => {
  header('Speed Round');
  $('main').innerHTML =
    `<div class="card center"><div style="font-size:50px">⚡</div><h2>60-Second Speed Round</h2><p>Answer as many multiplication facts (0–12) as you can. Wrong answers don't stop the clock.</p><div class="big-num">${S.speedBest}</div><div class="muted">Your best</div></div><button class="btn alt block" data-act="spgo">Go!</button>`;
};
ACTS.spgo = () => {
  const list = factList(
    ['mul'],
    Array.from({ length: 13 }, (_, i) => i)
  );
  let last = null;
  runFacts({
    time: 60,
    mode: 'type',
    okPause: 120,
    wrongPause: 700,
    next: () => {
      const k = pickFact(list, last);
      last = k;
      return Object.assign({ key: k }, factQ(k));
    },
    onEnd: r => {
      const best = r.right > S.speedBest;
      if (best) S.speedBest = r.right;
      save();
      checkAch();
      endCard(best ? '🏆 New best!' : 'Time!', r, `<div class="muted">Best: ${S.speedBest}</div>`, 'spgo');
    },
  });
};
