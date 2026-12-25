/* 7th grade: adding, subtracting, multiplying and dividing rational numbers */
const g7n = [
  {
    id: 'g7n1',
    t: 'Adding & Subtracting Integers',
    std: '7.NS.1',
    learn: `<p><b>Same signs:</b> add and keep the sign. −4 + (−6) = −10</p>
      <p><b>Different signs:</b> subtract the absolute values and keep the sign of the one farther from 0. −9 + 5 = −4</p>
      <p class="rule">Subtracting = adding the opposite</p>
      <div class="ex"><b>Example:</b> 3 − (−8) = 3 + 8 = 11 &nbsp; · &nbsp; −2 − 7 = −2 + (−7) = −9</div>`,
    gen() {
      const a = RN(-20, 20),
        b = RN(-20, 20),
        add = R(0, 1);
      const ans = add ? a + b : a - b;
      return num(
        `${n2s(a)} ${add ? '+' : '−'} ${P(b)} = ?`,
        ans,
        add
          ? 'Same signs → add and keep the sign. Different signs → subtract and keep the sign of the larger absolute value.'
          : 'Change subtraction to adding the opposite.',
        add ? `${n2s(a)} + ${P(b)} = ${n2s(ans)}` : `${n2s(a)} − ${P(b)} = ${n2s(a)} + ${P(-b)} = ${n2s(ans)}`
      );
    },
  },
  {
    id: 'g7n2',
    t: 'Multiplying & Dividing Integers',
    std: '7.NS.2',
    learn: `<p class="rule">Same signs → positive · Different signs → negative</p>
      <ul><li>(−6)(−4) = 24</li><li>(−6)(4) = −24</li><li>−36 ÷ 9 = −4</li><li>−36 ÷ (−9) = 4</li></ul>
      <p>With several factors, count the negatives: an <b>even</b> count gives a positive answer, an <b>odd</b> count gives a negative.</p>`,
    gen() {
      const t = R(0, 2),
        hint = 'Same signs → positive. Different signs → negative.';
      if (t === 0) {
        const a = RN(-12, 12),
          b = RN(-12, 12);
        return num(
          `${P(a)} × ${P(b)} = ?`,
          a * b,
          hint,
          `${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a * b)}; signs ${a * b > 0 ? 'match → positive' : 'differ → negative'} → ${n2s(a * b)}`
        );
      }
      if (t === 1) {
        const b = RN(-12, 12),
          q = RN(-12, 12),
          a = b * q;
        return num(
          `${n2s(a)} ÷ ${P(b)} = ?`,
          q,
          hint,
          `${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(q)}; ${q > 0 ? 'same signs → positive' : 'different signs → negative'} → ${n2s(q)}`
        );
      }
      const a = RN(-6, 6),
        b = RN(-6, 6),
        c = RN(-5, 5);
      const neg = [a, b, c].filter(x => x < 0).length;
      return num(
        `${P(a)} × ${P(b)} × ${P(c)} = ?`,
        a * b * c,
        'Count the negative factors: even → positive, odd → negative.',
        `${neg} negative factor${neg === 1 ? '' : 's'} → ${neg % 2 ? 'negative' : 'positive'}. ${n2s(a * b * c)}`
      );
    },
  },
  {
    id: 'g7n3',
    t: 'Operations with Rational Numbers',
    std: '7.NS.1–2',
    learn: `<p>Fractions and decimals follow the <b>same sign rules</b> as integers.</p>
      <ul><li>Add/subtract fractions: get a common denominator first.</li><li>Multiply fractions: multiply across.</li><li>Divide fractions: multiply by the reciprocal.</li></ul>
      <div class="ex"><b>Example:</b> ${fh(-1, 2)} + ${fh(1, 3)} = ${fh(-3, 6)} + ${fh(2, 6)} = ${fh(-1, 6)}</div>
      <div class="ex"><b>Example:</b> (−0.4)(2.5) = −1</div>
      <p>Type fraction answers with the / key, like −1/6.</p>`,
    gen() {
      if (R(0, 2) === 0) {
        const A = RN(-60, 60),
          B = RN(-60, 60),
          op = pick(['+', '−', '×']);
        const a = A / 10,
          b = B / 10,
          ans = op === '+' ? (A + B) / 10 : op === '−' ? (A - B) / 10 : (A * B) / 100;
        return num(
          `${n2s(a)} ${op} ${P(b)} = ?`,
          ans,
          'Use the integer sign rules with the decimals.',
          `${n2s(a)} ${op} ${P(b)} = ${n2s(ans)}`
        );
      }
      const b = R(2, 8),
        d = R(2, 8),
        a = RN(-7, 7),
        c = RN(-7, 7),
        op = pick(['+', '−', '×', '÷']);
      let f;
      if (op === '+') f = F(a * d + c * b, b * d);
      else if (op === '−') f = F(a * d - c * b, b * d);
      else if (op === '×') f = F(a * c, b * d);
      else f = F(a * d, b * c);
      const hint =
        op === '+' || op === '−'
          ? `Common denominator: ${lcm(b, d)}.`
          : op === '×'
            ? 'Multiply numerators and denominators. Then apply the sign rule.'
            : 'Multiply by the reciprocal of the second fraction. Then apply the sign rule.';
      const simp = (n0, d0) => {
        const g = F(n0, d0);
        return g.n !== n0 || g.d !== d0 ? ` = ${fa(g)}` : '';
      };
      let sol;
      if (op === '+' || op === '−') {
        const L = lcm(b, d),
          n1 = (a * L) / b,
          n2 = (c * L) / d,
          nn = op === '+' ? n1 + n2 : n1 - n2;
        sol = `${fh(n1, L)} ${op} ${fP(n2, L)} = ${fh(nn, L)}${simp(nn, L)}`;
      } else if (op === '×') sol = `Multiply across: ${fh(a * c, b * d)}${simp(a * c, b * d)}`;
      else sol = `${fP(a, b)} × ${fP(d, c)} = ${fh(a * d, b * c)}${simp(a * d, b * c)}`;
      return num(`${fP(a, b)} ${op} ${fP(c, d)} = ?`, f, hint, sol);
    },
  },
  {
    id: 'g7n4',
    t: 'Fractions as Decimals',
    std: '7.NS.2d',
    learn: `<p>A fraction is a division problem: ${fh(3, 8)} = 3 ÷ 8 = 0.375.</p>
      <p>Every fraction's decimal either <b>terminates</b> (ends) or <b>repeats</b>.</p>
      <p>Shortcut: simplify the fraction. If the denominator's only prime factors are 2s and 5s, it terminates. Otherwise it repeats.</p>
      <div class="ex">${fh(7, 20)} = 0.35 (terminates) · ${fh(5, 6)} = 0.8333… (repeats)</div>`,
    gen() {
      if (R(0, 1)) {
        const d = pick([2, 4, 5, 8, 10, 20, 25, 40]);
        let n;
        do {
          n = R(1, d * 2);
        } while (n % d === 0);
        return num(`Write ${fh(n, d)} as a decimal.`, n / d, `Divide ${n} by ${d}.`, `${n} ÷ ${d} = ${n2s(n / d)}`);
      }
      const d = pick([3, 6, 7, 9, 11, 12, 15, 4, 8, 16, 20, 25, 40, 50]);
      let n;
      do {
        n = R(1, d - 1);
      } while (gcd(n, d) !== 1);
      let dd = d;
      while (dd % 2 === 0) dd /= 2;
      while (dd % 5 === 0) dd /= 5;
      const term = dd === 1;
      return mc(
        `Does the decimal for ${fh(n, d)} terminate or repeat?`,
        term ? 'Terminates' : 'Repeats',
        ['Terminates', 'Repeats'],
        'Look at the denominator. Only 2s and 5s → terminates.',
        `${d} ${term ? 'has only factors of 2 and 5' : 'has a prime factor other than 2 or 5'} → ${term ? 'terminates' : 'repeats'}. ${n} ÷ ${d} = ${term ? n2s(n / d) : (n / d).toFixed(5) + '…'}`
      );
    },
  },
  {
    id: 'g7n5',
    t: 'Rational Number Word Problems',
    std: '7.NS.3',
    learn: `<p>Turn the story into an expression. Words like <b>rose, gained, deposited</b> mean add. <b>Fell, spent, descended</b> mean subtract.</p>
      <p>Distance between two numbers on a number line = |a − b|.</p>
      <div class="ex"><b>Example:</b> It was −6°F at dawn, rose 15°, then fell 4°. −6 + 15 − 4 = 5°F</div>`,
    gen() {
      const t = R(0, 3);
      if (t === 0) {
        const a = R(-15, 5),
          up = R(5, 20),
          dn = R(3, 15);
        return num(
          `At 6 a.m. the temperature in DeRidder was ${n2s(a)}°F. It rose ${up}° by noon, then fell ${dn}° by evening. What was the evening temperature?`,
          a + up - dn,
          'Start, add the rise, subtract the drop.',
          `${n2s(a)} + ${up} − ${dn} = ${n2s(a + up - dn)}°F`
        );
      }
      if (t === 1) {
        const s = -R(20, 60),
          up = R(5, 15),
          dn = R(5, 25);
        return num(
          `A diver is at ${n2s(s)} ft. She rises ${up} ft, then descends ${dn} ft. What is her new elevation (in feet)?`,
          s + up - dn,
          'Below sea level is negative. Rising adds, descending subtracts.',
          `${n2s(s)} + ${up} − ${dn} = ${n2s(s + up - dn)} ft`
        );
      }
      if (t === 2) {
        let a, b;
        do {
          a = R(-20, 20);
          b = R(-20, 20);
        } while (a === b);
        return num(
          `How far apart are ${n2s(a)} and ${n2s(b)} on a number line?`,
          Math.abs(a - b),
          'Distance = |a − b|.',
          `|${n2s(a)} − ${P(b)}| = ${Math.abs(a - b)}`
        );
      }
      const k = R(2, 6),
        each = R(3, 15);
      return num(
        `${k} friends split a $${k * each} debt equally. What is the change in each friend's money (in dollars)?`,
        -each,
        'A debt is a negative amount. Divide it equally.',
        `−${k * each} ÷ ${k} = ${n2s(-each)}`
      );
    },
  },
];
