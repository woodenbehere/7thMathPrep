/* 7th grade: proportional relationships */
const g7p = [
  {
    id: 'g7p1',
    t: 'Unit Rates with Fractions',
    std: '7.RP.1',
    learn: `<p>Sometimes a rate uses fractions, like walking ${fh(1, 2)} mile in ${fh(1, 4)} hour.</p>
      <p>Divide to find the amount for <b>1</b> unit: ${fh(1, 2)} ÷ ${fh(1, 4)} = ${fh(1, 2)} × ${fh(4, 1)} = 2 miles per hour.</p>
      <div class="ex"><b>Example:</b> Paint ${fh(2, 3)} of a wall in ${fh(1, 2)} hour → ${fh(2, 3)} ÷ ${fh(1, 2)} = ${fh(4, 3)} walls per hour</div>`,
    gen() {
      const b = R(2, 8),
        d = R(2, 8),
        a = R(1, b - 1),
        c = R(1, d - 1);
      const f = F(a * d, b * c);
      const ctx = pick([
        ['walks', 'mile', 'miles per hour'],
        ['paints', 'of a fence', 'fences per hour'],
        ['mows', 'of a field', 'fields per hour'],
        ['bikes', 'mile', 'miles per hour'],
      ]);
      return num(
        `Mia ${ctx[0]} ${fh(a, b)} ${ctx[1]} in ${fh(c, d)} hour. What is the unit rate in ${ctx[2]}?`,
        f,
        'Divide the amount by the time. Multiply by the reciprocal of the time.',
        `${fh(a, b)} ÷ ${fh(c, d)} = ${fh(a, b)} × ${fh(d, c)} = ${fa(f)} ${ctx[2]}`
      );
    },
  },
  {
    id: 'g7p2',
    t: 'Constant of Proportionality',
    std: '7.RP.2b–c',
    learn: `<p>In a proportional relationship, y = <b>k</b>x. The constant <b>k</b> = y ÷ x and is the same for every pair.</p>
      <p>On a graph, k is the y-value when x = 1, and the line goes through (0, 0).</p>
      <div class="ex"><b>Example:</b> ${table([
        ['2', '5'],
        ['4', '10'],
        ['6', '15'],
      ])} k = 5 ÷ 2 = 2.5, so y = 2.5x</div>`,
    gen() {
      const k = pick([2, 3, 4, 5, 6, 1.5, 2.5, 0.5, 0.25, 0.75, 3.5]),
        t = R(0, 2);
      if (t === 0) {
        const xs = uniq([R(1, 4) * 2, R(3, 6) * 2, R(7, 10) * 2]).sort((a, b) => a - b);
        return num(
          `Find the constant of proportionality (k).${table(xs.map(x => [x, n2s(k * x)]))}`,
          k,
          'k = y ÷ x for any pair.',
          `${n2s(k * xs[0])} ÷ ${xs[0]} = ${n2s(k)}, so y = ${n2s(k)}x`
        );
      }
      if (t === 1) {
        const x = R(2, 12) * 2;
        return num(
          `y is proportional to x. When x = ${x}, y = ${n2s(k * x)}. What is k?`,
          k,
          'k = y ÷ x',
          `${n2s(k * x)} ÷ ${x} = ${n2s(k)}`
        );
      }
      const x = R(2, 12) * 2,
        z = R(2, 15) * 2;
      return num(
        `y is proportional to x, and y = ${n2s(k * x)} when x = ${x}. Find y when x = ${z}.`,
        k * z,
        'First find k = y ÷ x. Then y = kx.',
        `k = ${n2s(k * x)} ÷ ${x} = ${n2s(k)}; y = ${n2s(k)} × ${z} = ${n2s(k * z)}`
      );
    },
  },
  {
    id: 'g7p3',
    t: 'Is It Proportional?',
    std: '7.RP.2a',
    learn: `<p>A relationship is <b>proportional</b> if y ÷ x is the same for every pair (and (0, 0) fits).</p>
      <p>Its graph is a <b>straight line through the origin</b>. Its equation looks like y = kx with nothing added.</p>
      <div class="ex">y = 4x ✓ proportional · y = 4x + 1 ✗ (doesn't pass through 0, 0)</div>`,
    gen() {
      if (R(0, 2) === 0) {
        const k = R(2, 9);
        return mc(
          'Which equation shows a <b>proportional</b> relationship?',
          `y = ${k}x`,
          [`y = ${k}x + ${R(1, 9)}`, `y = x + ${k}`, `y = ${k}x − ${R(1, 9)}`],
          'Proportional equations look like y = kx — nothing added or subtracted.',
          `y = ${k}x has the form y = kx.`
        );
      }
      const k = R(2, 6),
        prop = R(0, 1),
        b = R(1, 5),
        xs = uniq([R(1, 3), R(4, 6), R(7, 9)]);
      const f = x => (prop ? k * x : k * x + b);
      return mc(
        `Is this relationship proportional?${table(xs.map(x => [x, f(x)]))}`,
        prop ? 'Proportional' : 'Not proportional',
        ['Proportional', 'Not proportional'],
        'Divide y by x for each pair. Are the results all the same?',
        prop
          ? `Every y ÷ x = ${k}, so it is proportional.`
          : `y ÷ x changes (${xs.map(x => n2s(r2(f(x) / x))).join(', ')}), so it is not proportional.`
      );
    },
  },
  {
    id: 'g7p4',
    t: 'Solving Proportion Problems',
    std: '7.RP.3',
    learn: `<p>Set up two equal ratios and solve. Or find the unit rate first, then multiply.</p>
      <div class="ex"><b>Example:</b> 5 notebooks cost $8.75. How much do 8 cost?<br>Unit rate: $8.75 ÷ 5 = $1.75 → 8 × $1.75 = $14.00</div>
      <div class="ex"><b>Example:</b> ${fh(3, 4)} = <span class="fr"><span>x</span><span>20</span></span> → 4 × 5 = 20, so x = 3 × 5 = 15</div>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const n1 = R(2, 8),
          u = R(50, 400),
          n2 = RNX(3, 15, [n1]);
        return num(
          `${n1} notebooks cost ${money((n1 * u) / 100)}. At the same price, how much do ${n2} notebooks cost (in dollars)?`,
          (n2 * u) / 100,
          'Find the cost of 1 notebook first.',
          `${money((n1 * u) / 100)} ÷ ${n1} = ${money(u / 100)}; × ${n2} = ${money((n2 * u) / 100)}`,
          0.005
        );
      }
      if (t === 1) {
        const a = R(1, 9),
          b = R(a + 1, 12),
          k = R(2, 8);
        return num(
          `Solve: ${fh(a, b)} = <span class="fr"><span>x</span><span>${b * k}</span></span>`,
          a * k,
          `What do you multiply ${b} by to get ${b * k}?`,
          `${b} × ${k} = ${b * k}, so x = ${a} × ${k} = ${a * k}`
        );
      }
      const g = R(2, 6),
        mi = R(25, 60),
        h2 = R(2, 9);
      return num(
        `A truck uses ${g} gallons of gas to go ${g * mi} miles. How many miles can it go on ${h2} gallons?`,
        mi * h2,
        'Miles per gallon first, then multiply.',
        `${g * mi} ÷ ${g} = ${mi} mpg; ${mi} × ${h2} = ${mi * h2} miles`
      );
    },
  },
];
