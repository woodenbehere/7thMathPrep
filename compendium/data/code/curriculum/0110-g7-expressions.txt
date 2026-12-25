/* 7th grade: expressions, equations and inequalities */
const g7e = [
  {
    id: 'g7e1',
    t: 'Combining Like Terms',
    std: '7.EE.1',
    learn: `<p><b>Like terms</b> have the same variable part: 5x and −2x are like terms; 7 and −3 are like terms.</p>
      <p>Add or subtract their coefficients. Keep the sign in front of each term with it.</p>
      <div class="ex"><b>Example:</b> 4x + 7 − 6x − 2 → (4x − 6x) + (7 − 2) = −2x + 5</div>`,
    gen() {
      let a, c;
      do {
        a = RN(-9, 9);
        c = RN(-9, 9);
      } while (a + c === 0);
      const b = RN(-12, 12),
        d = RN(-12, 12);
      const parts = [
        [a, 'x'],
        [b, ''],
        [c, 'x'],
        [d, ''],
      ];
      const expr = parts
        .map(([k, v], i) => {
          const s = v ? term(Math.abs(k), v) : String(Math.abs(k));
          return i === 0 ? (k < 0 ? M : '') + s : (k < 0 ? ` ${M} ` : ' + ') + s;
        })
        .join('');
      const right = lin(a + c, b + d);
      return mc(
        `Simplify: ${expr}`,
        right,
        [lin(a - c, b + d), lin(a + c, b - d), lin(-(a + c), b + d), lin(a + c, -(b + d))],
        'Group the x terms together and the number terms together. Keep each sign with its term.',
        `x terms: ${n2s(a)} + ${P(c)} = ${n2s(a + c)}; numbers: ${n2s(b)} + ${P(d)} = ${n2s(b + d)} → ${right}`
      );
    },
  },
  {
    id: 'g7e2',
    t: 'Distributing & Factoring',
    std: '7.EE.1–2',
    learn: `<p><b>Distribute:</b> multiply the outside number by <b>every</b> term inside. −3(2x − 5) = −6x + 15</p>
      <p><b>Factor:</b> pull out the greatest common factor. 12x + 18 = 6(2x + 3)</p>
      <p>Check factoring by distributing back.</p>`,
    gen() {
      if (R(0, 1)) {
        const a = RNX(-6, 6, [0, 1, -1]),
          b = R(1, 6),
          c = RN(-9, 9);
        return mc(
          `Expand: ${n2s(a)}(${lin(b, c)})`,
          lin(a * b, a * c),
          [lin(a * b, c), lin(a * b, -a * c), lin(a + b, a * c), lin(b, a * c)],
          `Multiply ${n2s(a)} by BOTH terms inside the parentheses.`,
          `${n2s(a)} · ${term(b, 'x')} = ${term(a * b, 'x')}, ${n2s(a)} · ${P(c)} = ${n2s(a * c)} → ${lin(a * b, a * c)}`
        );
      }
      const g = R(2, 9);
      let m, n;
      do {
        m = R(1, 6);
        n = RN(-9, 9);
      } while (gcd(m, n) !== 1);
      const right = `${g}(${lin(m, n)})`;
      const dist = [
        `${g}(${lin(m * g, n)})`,
        `${g}(${lin(m, n * g)})`,
        `${g * m}(x ${n < 0 ? M : '+'} ${Math.abs(n)})`,
        `${g}(${lin(m, -n)})`,
      ];
      return mc(
        `Factor using the GCF: ${lin(g * m, g * n)}`,
        right,
        dist,
        'Find the greatest number that divides both terms.',
        `GCF = ${g}. ${lin(g * m, g * n)} = ${right}`
      );
    },
  },
  {
    id: 'g7e3',
    t: 'Two-Step Equations: px + q = r',
    std: '7.EE.4a',
    learn: `<p>Undo in reverse order: first <b>add or subtract</b>, then <b>multiply or divide</b>.</p>
      <div class="ex"><b>Example:</b> 3x + 7 = −8<br>Subtract 7: 3x = −15<br>Divide by 3: x = −5<br>Check: 3(−5) + 7 = −8 ✓</div>`,
    gen() {
      const x = RN(-10, 10),
        p = RNX(-9, 9, [0, 1]),
        q = RN(-15, 15),
        r = p * x + q;
      if (R(0, 3) === 0) {
        const d = R(2, 6),
          xx = d * RN(-6, 6),
          rr = xx / d + q;
        return num(
          `Solve: <span class="fr"><span>x</span><span>${d}</span></span> ${q < 0 ? M : '+'} ${Math.abs(q)} = ${n2s(rr)}`,
          xx,
          `${q < 0 ? 'Add' : 'Subtract'} ${Math.abs(q)} first, then multiply by ${d}.`,
          `x/${d} = ${n2s(rr - q)} → x = ${n2s(rr - q)} × ${d} = ${n2s(xx)}`
        );
      }
      return num(
        `Solve: ${lin(p, q)} = ${n2s(r)}`,
        x,
        `${q < 0 ? 'Add' : 'Subtract'} ${Math.abs(q)} on both sides, then divide by ${n2s(p)}.`,
        `${term(p, 'x')} = ${n2s(r)} ${q < 0 ? '+' : M} ${Math.abs(q)} = ${n2s(r - q)} → x = ${n2s(r - q)} ÷ ${P(p)} = ${n2s(x)}`
      );
    },
  },
  {
    id: 'g7e4',
    t: 'Equations: p(x + q) = r',
    std: '7.EE.4a',
    learn: `<p>Two ways to solve:</p>
      <ul><li><b>Divide first:</b> 4(x − 3) = 20 → x − 3 = 5 → x = 8</li><li><b>Distribute first:</b> 4x − 12 = 20 → 4x = 32 → x = 8</li></ul>
      <p>Dividing first is usually faster when r divides evenly by p.</p>`,
    gen() {
      const p = RNX(-6, 6, [0, 1, -1]),
        x = RN(-10, 10),
        q = RN(-9, 9),
        r = p * (x + q);
      return num(
        `Solve: ${n2s(p)}(${lin(1, q)}) = ${n2s(r)}`,
        x,
        `Divide both sides by ${n2s(p)} first.`,
        `${lin(1, q)} = ${n2s(r)} ÷ ${P(p)} = ${n2s(x + q)} → x = ${n2s(x + q)} ${q < 0 ? '+' : M} ${Math.abs(q)} = ${n2s(x)}`
      );
    },
  },
  {
    id: 'g7e5',
    t: 'Two-Step Inequalities',
    std: '7.EE.4b',
    learn: `<p>Solve an inequality just like an equation, with one big rule:</p>
      <p class="rule">Multiply or divide by a NEGATIVE → FLIP the sign</p>
      <div class="ex"><b>Example:</b> −2x + 5 &gt; 11 → −2x &gt; 6 → divide by −2 and flip → x &lt; −3</div>
      <p>≥ and ≤ include the number itself (closed dot on a number line).</p>`,
    gen() {
      const p = RNX(-6, 6, [0, 1, -1]),
        x0 = R(-8, 8),
        q = RN(-12, 12),
        r = p * x0 + q;
      const syms = ['>', '<', '≥', '≤'],
        s = pick(syms),
        flip = { '>': '<', '<': '>', '≥': '≤', '≤': '≥' };
      const out = p < 0 ? flip[s] : s;
      return mc(
        `Solve: ${lin(p, q)} ${s} ${n2s(r)}`,
        `x ${out} ${n2s(x0)}`,
        syms.map(z => `x ${z} ${n2s(x0)}`),
        p < 0
          ? 'You will divide by a negative number — remember to flip the sign!'
          : 'Undo the + or − first, then divide.',
        `${term(p, 'x')} ${s} ${n2s(r - q)} → divide by ${n2s(p)}${p < 0 ? ' and FLIP' : ''} → x ${out} ${n2s(x0)}`
      );
    },
  },
  {
    id: 'g7e6',
    t: 'Writing Equations from Words',
    std: '7.EE.4a',
    learn: `<p>Steps: (1) Choose a variable for the unknown. (2) Write an equation from the story. (3) Solve. (4) Check that the answer makes sense.</p>
      <div class="ex"><b>Example:</b> A phone plan costs $20 plus $0.10 per text. The bill is $27.50. How many texts?<br>20 + 0.10t = 27.50 → 0.10t = 7.50 → t = 75 texts</div>`,
    gen() {
      const t = R(0, 3);
      if (t === 0) {
        const s = R(10, 80),
          w = R(5, 25),
          n = R(3, 15);
        return num(
          `Maria has $${s} and saves $${w} each week. After how many weeks will she have $${s + w * n}?`,
          n,
          `Write ${s} + ${w}w = ${s + w * n}.`,
          `${s} + ${w}w = ${s + w * n} → ${w}w = ${w * n} → w = ${n} weeks`
        );
      }
      if (t === 1) {
        const b = R(15, 40),
          rate = pick([0.05, 0.1, 0.25]),
          n = R(4, 40) * 5,
          tot = r2(b + rate * n);
        return num(
          `A phone plan costs $${b} plus ${money(rate)} per text. The bill is ${money(tot)}. How many texts were sent?`,
          n,
          `${b} + ${rate}t = ${n2s(tot)}`,
          `${rate}t = ${n2s(r2(tot - b))} → t = ${n}`
        );
      }
      if (t === 2) {
        const L = R(8, 30),
          W = R(3, L - 1);
        return num(
          `A rectangle has a length of ${L} cm and a perimeter of ${2 * (L + W)} cm. What is its width (cm)?`,
          W,
          `P = 2L + 2W, so ${2 * (L + W)} = 2(${L}) + 2w.`,
          `${2 * (L + W)} = ${2 * L} + 2w → 2w = ${2 * W} → w = ${W} cm`
        );
      }
      const fee = R(50, 200),
        pr = R(5, 20),
        n = R(10, 40);
      return num(
        `A field trip costs $${fee} for the bus plus $${pr} per student. The total is $${fee + pr * n}. How many students went?`,
        n,
        `${fee} + ${pr}s = ${fee + pr * n}`,
        `${pr}s = ${pr * n} → s = ${n} students`
      );
    },
  },
];
