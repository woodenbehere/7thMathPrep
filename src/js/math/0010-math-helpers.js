/* Random numbers, fractions and number formatting shared by every lesson */
/* 7thMathPrep — lesson content + problem generators
   Each generator returns {q, a, type:'num'|'mc', choices?, hint, sol, tol?}
   a: number | {n,d} fraction | string (mc) */
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const RN = (a, b) => {
  let x;
  do {
    x = R(a, b);
  } while (x === 0);
  return x;
};
const RNX = (a, b, ex) => {
  let x;
  do {
    x = R(a, b);
  } while (ex.includes(x));
  return x;
};
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};
const lcm = (a, b) => (a / gcd(a, b)) * b;
const r2 = x => Math.round((x + Number.EPSILON) * 100) / 100;
const M = '−';
const n2s = x => {
  const v = Math.round(x * 1e6) / 1e6;
  return (v < 0 ? M : '') + String(Math.abs(v));
};
const P = x => (x < 0 ? `(${n2s(x)})` : n2s(x));
const F = (n, d) => {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
};
const fh = (n, d) => {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (d === 1) return n2s(n);
  return (n < 0 ? M : '') + `<span class="fr"><span>${Math.abs(n)}</span><span>${d}</span></span>`;
};
const fa = f => fh(f.n, f.d);
const fP = (n, d) => (n * d < 0 ? `(${fh(n, d)})` : fh(n, d));
const money = x => '$' + x.toFixed(2);
const half = h => {
  const w = Math.floor(h / 2),
    r = h % 2;
  return r ? (w ? w + '½' : '½') : String(w);
};
