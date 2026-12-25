/* 6th grade review: exponents, expressions, one-step equations, variables */
const g6e = [
  {
    id: 'g6e1',
    t: 'Exponents & Order of Operations',
    std: '6.EE.1',
    learn: `<p>An <b>exponent</b> tells how many times to multiply the base by itself: 4<sup>3</sup> = 4 × 4 × 4 = 64.</p>
      <p class="rule">Order: Parentheses → Exponents → Multiply/Divide (left to right) → Add/Subtract (left to right)</p>
      <div class="ex"><b>Example:</b> 3 + 4 × 5 = 3 + 20 = 23 (not 35!)</div>
      <div class="ex"><b>Example:</b> (2 + 3)<sup>2</sup> − 6 ÷ 2 = 5<sup>2</sup> − 3 = 25 − 3 = 22</div>`,
    gen() {
      const t = R(0, 4);
      const hint = 'Parentheses, then exponents, then × and ÷ left to right, then + and − left to right.';
      if (t === 0) {
        const a = R(2, 9),
          b = a <= 5 ? R(2, 3) : 2;
        return num(
          `${a}<sup>${b}</sup> = ?`,
          a ** b,
          `Multiply ${a} by itself ${b} times.`,
          `${Array(b).fill(a).join(' × ')} = ${a ** b}`
        );
      }
      if (t === 1) {
        const a = R(2, 20),
          b = R(2, 9),
          c = R(2, 9);
        return num(
          `${a} + ${b} × ${c} = ?`,
          a + b * c,
          hint,
          `Multiply first: ${b} × ${c} = ${b * c}. Then ${a} + ${b * c} = ${a + b * c}`
        );
      }
      if (t === 2) {
        const a = R(1, 9),
          b = R(1, 9),
          c = R(2, 6),
          d = R(1, (a + b) * c);
        return num(
          `(${a} + ${b}) × ${c} − ${d} = ?`,
          (a + b) * c - d,
          hint,
          `(${a + b}) × ${c} = ${(a + b) * c}; ${(a + b) * c} − ${d} = ${(a + b) * c - d}`
        );
      }
      if (t === 3) {
        const a = R(5, 12),
          b = R(2, 5),
          c = R(2, 5);
        return num(
          `${a}<sup>2</sup> − ${b} × ${c} = ?`,
          a * a - b * c,
          hint,
          `${a}<sup>2</sup> = ${a * a}; ${b} × ${c} = ${b * c}; ${a * a} − ${b * c} = ${a * a - b * c}`
        );
      }
      const b = R(2, 9),
        a = b * R(2, 9),
        c = R(2, 9),
        d = R(2, 9);
      return num(
        `${a} ÷ ${b} + ${c} × ${d} = ?`,
        a / b + c * d,
        hint,
        `${a} ÷ ${b} = ${a / b}; ${c} × ${d} = ${c * d}; ${a / b} + ${c * d} = ${a / b + c * d}`
      );
    },
  },
  {
    id: 'g6e2',
    t: 'Evaluating Expressions',
    std: '6.EE.2',
    learn: `<p>To <b>evaluate</b> an expression, replace each variable with its value, then follow the order of operations.</p>
      <p>Remember: 3x means 3 × x.</p>
      <div class="ex"><b>Example:</b> Evaluate 4x − 7 when x = 5 → 4(5) − 7 = 20 − 7 = 13</div>
      <div class="ex"><b>Example:</b> x<sup>2</sup> + 2y when x = 3, y = 4 → 9 + 8 = 17</div>`,
    gen() {
      const t = R(0, 3);
      if (t === 0) {
        const p = R(2, 9),
          q = R(1, 20),
          x = R(2, 10);
        return num(
          `Evaluate ${p}x + ${q} when x = ${x}.`,
          p * x + q,
          'Replace x with its value. 3x means 3 × x.',
          `${p}(${x}) + ${q} = ${p * x} + ${q} = ${p * x + q}`
        );
      }
      if (t === 1) {
        const p = R(2, 8),
          a = R(2, 9),
          b = R(1, p * a);
        return num(
          `Evaluate ${p}a − b when a = ${a} and b = ${b}.`,
          p * a - b,
          'Substitute both values, multiply first, then subtract.',
          `${p}(${a}) − ${b} = ${p * a} − ${b} = ${p * a - b}`
        );
      }
      if (t === 2) {
        const x = R(2, 12),
          q = R(1, 30);
        return num(
          `Evaluate x<sup>2</sup> + ${q} when x = ${x}.`,
          x * x + q,
          'Square x first.',
          `${x}<sup>2</sup> + ${q} = ${x * x} + ${q} = ${x * x + q}`
        );
      }
      const k = R(2, 7),
        q = R(1, 9),
        x = R(1, 10);
      return num(
        `Evaluate ${k}(x + ${q}) when x = ${x}.`,
        k * (x + q),
        'Do the parentheses first.',
        `${k}(${x} + ${q}) = ${k} × ${x + q} = ${k * (x + q)}`
      );
    },
  },
  {
    id: 'g6e3',
    t: 'One-Step Equations',
    std: '6.EE.7',
    learn: `<p>Solve an equation by doing the <b>inverse (opposite) operation</b> to both sides.</p>
      <ul><li>+ undoes −, and − undoes +</li><li>× undoes ÷, and ÷ undoes ×</li></ul>
      <div class="ex"><b>Example:</b> x + 9 = 23 → subtract 9 → x = 14</div>
      <div class="ex"><b>Example:</b> 6x = 42 → divide by 6 → x = 7</div>
      <p>Always check: put your answer back in. 14 + 9 = 23 ✓</p>`,
    gen() {
      const t = R(0, 3);
      if (t === 0) {
        const a = R(2, 30),
          x = R(0, 40);
        return num(`Solve: x + ${a} = ${x + a}`, x, `Subtract ${a} from both sides.`, `x = ${x + a} − ${a} = ${x}`);
      }
      if (t === 1) {
        const a = R(2, 30),
          x = R(a, 50);
        return num(`Solve: x − ${a} = ${x - a}`, x, `Add ${a} to both sides.`, `x = ${x - a} + ${a} = ${x}`);
      }
      if (t === 2) {
        const a = R(2, 12),
          x = R(1, 12);
        return num(`Solve: ${a}x = ${a * x}`, x, `Divide both sides by ${a}.`, `x = ${a * x} ÷ ${a} = ${x}`);
      }
      const a = R(2, 9),
        b = R(2, 12);
      return num(`Solve: x ÷ ${a} = ${b}`, a * b, `Multiply both sides by ${a}.`, `x = ${b} × ${a} = ${a * b}`);
    },
  },
  {
    id: 'g6e4',
    t: 'Independent & Dependent Variables',
    std: '6.EE.9',
    learn: `<p>The <b>independent variable</b> is the input you change or control. The <b>dependent variable</b> is the output — it <i>depends</i> on the input.</p>
      <div class="ex"><b>Example:</b> You earn $9 per hour. Hours worked (h) is independent; money earned (m) is dependent: m = 9h.</div>
      <p>In a table, look for the rule that turns every x into its y.</p>
      ${table(
        [
          ['1', '9'],
          ['2', '18'],
          ['3', '27'],
        ],
        ['h', 'm']
      )}`,
    gen() {
      if (R(0, 2) === 0) {
        const s = pick([
          ['hours you work', 'money you earn'],
          ['minutes you spend reading', 'pages you read'],
          ['number of tickets bought', 'total cost'],
          ['days a plant grows', "plant's height"],
          ['gallons of gas used', 'miles driven'],
        ]);
        return mc(
          `"The ${s[1]} depends on the ${s[0]}." Which is the <b>independent</b> variable?`,
          `the ${s[0]}`,
          [`the ${s[1]}`],
          'The independent variable is the input — the one that causes the change.',
          `The ${s[0]} is the input, so it is independent. The ${s[1]} depends on it.`
        );
      }
      const add = R(0, 1),
        k = add ? R(2, 15) : R(2, 9),
        xs = uniq([R(1, 4), R(5, 7), R(8, 10)]),
        X = R(11, 20);
      const f = x => (add ? x + k : k * x);
      return num(
        `Find the rule, then find y when x = ${X}.${table(xs.map(x => [x, f(x)]))}`,
        f(X),
        'Compare each y to its x. Is it added each time or multiplied?',
        `Rule: y = ${add ? 'x + ' + k : k + 'x'}. When x = ${X}, y = ${f(X)}.`
      );
    },
  },
];
