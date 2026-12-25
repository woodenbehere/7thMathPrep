/* Building blocks for problems: algebra terms, multiple choice, number answers, tables */
const term = (k, v) => (k === 1 ? v : k === -1 ? M + v : n2s(k) + v);
const lin = (k, c, v = 'x') => {
  if (k === 0) return n2s(c);
  let s = term(k, v);
  if (c > 0) s += ' + ' + c;
  else if (c < 0) s += ' ' + M + ' ' + Math.abs(c);
  return s;
};
const uniq = a => [...new Set(a)];
const mc = (q, correct, distractors, hint, sol) => {
  const ch = uniq([correct, ...distractors.filter(d => d !== correct)]).slice(0, 4);
  return { q, a: correct, type: 'mc', choices: shuffle(ch), hint, sol };
};
const num = (q, a, hint, sol, tol) => ({ q, a, type: 'num', hint, sol, tol });
const table = (rows, heads = ['x', 'y']) =>
  `<table class="dt"><tr><th>${heads[0]}</th>${rows.map(r => `<td>${r[0]}</td>`).join('')}</tr><tr><th>${heads[1]}</th>${rows.map(r => `<td>${r[1]}</td>`).join('')}</tr></table>`;
