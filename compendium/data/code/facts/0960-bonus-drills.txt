/* Bonus drills: perfect squares, fractions/decimals/percents, integer signs */
const FDP = [
  [1, 2],
  [1, 4],
  [3, 4],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [1, 10],
  [3, 10],
  [7, 10],
  [9, 10],
  [1, 8],
  [3, 8],
  [5, 8],
  [7, 8],
  [1, 20],
  [1, 25],
  [3, 20],
];
const DRILLS = {
  squares: {
    ic: 'x²',
    t: 'Perfect Squares',
    d: '0² through 15²',
    pad: {},
    gen: () => {
      const n = G.R(0, 15);
      return { q: `${n}²`, ans: n * n };
    },
  },
  fdp: {
    ic: '%',
    t: 'Fractions · Decimals · Percents',
    d: 'Quick conversions',
    pad: { dot: true },
    gen: () => {
      const [n, d] = G.pick(FDP),
        t = G.R(0, 3),
        dec = n / d,
        pct = Math.round(dec * 10000) / 100;
      if (t === 0) return { q: `${G.fh(n, d)} = ?%`, ans: pct };
      if (t === 1) return { q: `${G.fh(n, d)} as a decimal`, ans: dec };
      if (t === 2) return { q: `${G.n2s(pct)}% as a decimal`, ans: dec };
      return { q: `${G.n2s(dec)} = ?%`, ans: pct };
    },
  },
  signs: {
    ic: '±',
    t: 'Integer Sign Rules',
    d: 'Quick + − × ÷ with negatives',
    pad: { neg: true },
    gen: () => {
      const a = RN(-12, 12), // never 0, and every other number equally likely
        b = RN(-12, 12),
        op = G.R(0, 3),
        P = x => (x < 0 ? `(${G.n2s(x)})` : G.n2s(x));
      if (op === 0) return { q: `${G.n2s(a)} + ${P(b)}`, ans: a + b };
      if (op === 1) return { q: `${G.n2s(a)} − ${P(b)}`, ans: a - b };
      if (op === 2) return { q: `${P(a)} × ${P(b)}`, ans: a * b };
      return { q: `${G.n2s(a * b)} ÷ ${P(b)}`, ans: a };
    },
  },
};
V.drill = () => {
  const k = route.k,
    D = DRILLS[k];
  header(D.t);
  runFacts({
    total: 20,
    mode: 'type',
    pad: D.pad,
    next: D.gen,
    onEnd: r => {
      if (S.drills[k] === undefined || r.right > S.drills[k]) S.drills[k] = r.right;
      save();
      checkAch();
      endCard('Drill done!', r, `<div class="muted">Best: ${S.drills[k]}/20</div>`, 'tagain');
    },
  });
};
