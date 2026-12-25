/* The math-fact engine: every fact 0–12, Leitner boxes, picking the next fact, recording answers */
const OPN = { add: '+', sub: '−', mul: '×', div: '÷' };
function factQ(k) {
  const [op, a, b] = k.split(':');
  const x = +a,
    y = +b;
  if (op === 'add') return { q: `${x} + ${y}`, ans: x + y };
  if (op === 'sub') return { q: `${x + y} − ${y}`, ans: x };
  if (op === 'mul') return { q: `${x} × ${y}`, ans: x * y };
  return { q: `${x * y} ÷ ${y}`, ans: x };
}
function factList(ops, nums) {
  const L = [];
  for (const op of ops)
    for (let a = 0; a <= 12; a++)
      for (let b = 0; b <= 12; b++) {
        if (op === 'div' && b === 0) continue;
        if ((op === 'mul' || op === 'div') && !(nums.includes(a) || nums.includes(b))) continue;
        L.push(`${op}:${a}:${b}`);
      }
  return L;
}
const box = k => (S.facts[k] && S.facts[k].b) || 0;
function pickFact(list, last) {
  const w = list.map(k => (k === last ? 0 : box(k) === 0 ? 12 : (6 - box(k)) ** 2));
  let t = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) {
    t -= w[i];
    if (t <= 0) return list[i];
  }
  return list[0];
}
function recordFact(k, ok, ms, dk = dstr()) {
  const r = S.facts[k] || (S.facts[k] = { b: 0, n: 0, r: 0 });
  r.n++;
  if (ok) {
    r.r++;
    r.b = ms < 4000 ? Math.min(5, r.b + 1) : Math.max(r.b, 1);
  } else r.b = 1;
  S.totals.facts++;
  if (ok) S.totals.factsRight++;
  const d = day(dk);
  d.facts++;
  if (ok) d.right++;
}
const tableState = n => S.tables[n] || (S.tables[n] = { l: false, p: false, m: false });
const mastered = () => Array.from({ length: 13 }, (_, i) => i).filter(n => S.tables[n] && S.tables[n].m).length;
const gridStrong = () => {
  let c = 0;
  for (let a = 0; a <= 12; a++) for (let b = 0; b <= 12; b++) if (box(`mul:${a}:${b}`) >= 4) c++;
  return c;
};
