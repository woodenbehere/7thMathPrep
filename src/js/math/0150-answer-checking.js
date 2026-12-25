/* Checking a typed answer (fractions, decimals, tolerances) and the MathGen object the app uses */
function parseAns(s) {
  s = String(s).replace(/−/g, '-').replace(/\s+/g, '');
  if (/^-?\d+\/-?\d+$/.test(s)) {
    const [n, d] = s.split('/').map(Number);
    if (d === 0) return null;
    return { v: n / d, frac: true, n, d };
  }
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return { v: parseFloat(s), frac: false };
  return null;
}
const val = a => (typeof a === 'number' ? a : a.n / a.d);
const show = a => (typeof a === 'number' ? n2s(a) : typeof a === 'string' ? a : fa(a));
function check(p, input) {
  if (p.type === 'mc') return { ok: input === p.a };
  const u = parseAns(input);
  if (!u) return { invalid: true };
  const target = val(p.a);
  let tol = p.tol ?? 1e-9;
  if (!u.frac && typeof p.a === 'object' && p.a.d !== 1) {
    let dd = p.a.d;
    while (dd % 2 === 0) dd /= 2;
    while (dd % 5 === 0) dd /= 5;
    if (dd !== 1) tol = Math.max(tol, 0.006);
  }
  const ok = Math.abs(u.v - target) <= tol + 1e-9;
  let note = '';
  if (ok && u.frac && gcd(u.n, u.d) > 1) note = "Correct! Simplified, that's " + show(p.a) + '.';
  return { ok, note };
}

const MathGen = { UNITS, LESSONS, check, show, fh, n2s, R, pick, shuffle, gcd, F, fa };
/* global module -- lets Node load this file for tests; in the browser module is undefined */
if (typeof module !== 'undefined') module.exports = MathGen;
