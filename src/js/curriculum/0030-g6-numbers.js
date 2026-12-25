/* 6th grade review: dividing fractions, long division, decimals, GCF and LCM, integers */
const g6n = [
  {
    id: 'g6n1',
    t: 'Dividing Fractions',
    std: '6.NS.1',
    learn: `<p>To divide by a fraction, multiply by its <b>reciprocal</b> (flip it upside down).</p>
      <p class="rule">Keep · Change · Flip</p>
      <p>Keep the first fraction, change ÷ to ×, flip the second fraction. Then multiply across and simplify.</p>
      <div class="ex"><b>Example:</b> ${fh(2, 3)} ÷ ${fh(4, 5)} = ${fh(2, 3)} × ${fh(5, 4)} = ${fh(10, 12)} = ${fh(5, 6)}</div>
      <div class="ex"><b>Word problem:</b> How many ${fh(3, 4)}-cup servings are in 6 cups? 6 ÷ ${fh(3, 4)} = 6 × ${fh(4, 3)} = 8 servings.</div>`,
    gen() {
      if (R(0, 2) === 0) {
        const d = pick([2, 3, 4, 5, 8]),
          c = R(1, d - 1),
          w = R(2, 9);
        const ans = F(w * d, c);
        return num(
          `How many ${fh(c, d)}-cup servings are in ${w} cups of rice?`,
          ans,
          'Divide the total by the serving size. Dividing by a fraction = multiplying by its reciprocal.',
          `${w} ÷ ${fh(c, d)} = ${w} × ${fh(d, c)} = ${fa(ans)}`
        );
      }
      const b = R(2, 9),
        a = R(1, b + 3),
        d = R(2, 9),
        c = R(1, d + 2);
      const ans = F(a * d, b * c);
      return num(
        `${fh(a, b)} ÷ ${fh(c, d)} = ?`,
        ans,
        'Keep the first fraction, change ÷ to ×, flip the second fraction.',
        `${fh(a, b)} × ${fh(d, c)} = ${fh(a * d, b * c)}${ans.d !== b * c ? ' = ' + fa(ans) : ''}`
      );
    },
  },
  {
    id: 'g6n2',
    t: 'Multi-Digit Division',
    std: '6.NS.2',
    learn: `<p>Long division repeats four steps: <b>Divide, Multiply, Subtract, Bring down</b>.</p>
      <p>Estimate first so you know about how big the answer should be. Round the divisor to a friendly number.</p>
      <div class="ex"><b>Example:</b> 5,712 ÷ 24. Estimate: 6,000 ÷ 25 ≈ 240.<br>57 ÷ 24 = 2 (48), 571 − 480 … → answer 238. Check: 24 × 238 = 5,712 ✓</div>`,
    gen() {
      const d = R(12, 48),
        qt = R(21, 250);
      return num(
        `${qt * d} ÷ ${d} = ?`,
        qt,
        `Estimate first: ${d} is close to ${Math.round(d / 10) * 10}. Then divide, multiply, subtract, bring down.`,
        `${d} × ${qt} = ${qt * d}, so ${qt * d} ÷ ${d} = ${qt}.`
      );
    },
  },
  {
    id: 'g6n3',
    t: 'Decimal Operations',
    std: '6.NS.3',
    learn: `<p><b>Add/Subtract:</b> line up the decimal points. Fill empty places with zeros.</p>
      <p><b>Multiply:</b> multiply like whole numbers, then count the total decimal places in both factors.</p>
      <p><b>Divide:</b> move the decimal in the divisor to make it a whole number, and move the dividend's decimal the same number of places.</p>
      <div class="ex"><b>Example:</b> 2.4 × 0.3 → 24 × 3 = 72, two decimal places → 0.72<br>
      1.56 ÷ 0.4 → 15.6 ÷ 4 = 3.9</div>`,
    gen() {
      const t = R(0, 3);
      if (t === 0) {
        const A = R(100, 9999),
          B = R(10, 999);
        const a = A / 100,
          b = B / 10;
        return num(
          `${a.toFixed(2)} + ${b.toFixed(1)} = ?`,
          r2(a + b),
          'Line up the decimal points. Write ' + b.toFixed(1) + ' as ' + b.toFixed(2) + '.',
          `${a.toFixed(2)} + ${b.toFixed(2)} = ${n2s(r2(a + b))}`
        );
      }
      if (t === 1) {
        const A = R(1000, 9999),
          B = R(100, A - 1);
        return num(
          `${(A / 100).toFixed(2)} − ${(B / 100).toFixed(2)} = ?`,
          (A - B) / 100,
          'Line up the decimal points and subtract like whole numbers.',
          `${(A / 100).toFixed(2)} − ${(B / 100).toFixed(2)} = ${n2s((A - B) / 100)}`
        );
      }
      if (t === 2) {
        const A = R(11, 99),
          B = R(2, 49);
        return num(
          `${n2s(A / 10)} × ${n2s(B / 10)} = ?`,
          (A * B) / 100,
          'Multiply as whole numbers, then count decimal places in both factors.',
          `${A} × ${B} = ${A * B}. There are 2 decimal places → ${n2s((A * B) / 100)}`
        );
      }
      const Q = R(12, 95),
        B = R(2, 9);
      return num(
        `${n2s((Q * B) / 100)} ÷ ${n2s(B / 10)} = ?`,
        Q / 10,
        'Move both decimal points one place right so the divisor is a whole number.',
        `${n2s((Q * B) / 100)} ÷ ${n2s(B / 10)} = ${n2s((Q * B) / 10)} ÷ ${B} = ${n2s(Q / 10)}`
      );
    },
  },
  {
    id: 'g6n4',
    t: 'GCF and LCM',
    std: '6.NS.4',
    learn: `<p>The <b>Greatest Common Factor (GCF)</b> is the largest number that divides both numbers evenly.</p>
      <p>The <b>Least Common Multiple (LCM)</b> is the smallest number both numbers divide into.</p>
      <div class="ex"><b>GCF of 18 and 24:</b> factors of 18: 1, 2, 3, <b>6</b>, 9, 18; factors of 24: 1, 2, 3, 4, <b>6</b>, 8, 12, 24 → GCF = 6</div>
      <div class="ex"><b>LCM of 6 and 8:</b> multiples of 8: 8, 16, <b>24</b> … 24 is the first one 6 divides → LCM = 24</div>
      <p>Tip: GCF helps simplify fractions. LCM helps find common denominators.</p>`,
    gen() {
      if (R(0, 1)) {
        const g = R(2, 12);
        let m, n;
        do {
          m = R(1, 9);
          n = R(2, 9);
        } while (m === n || gcd(m, n) !== 1);
        const a = g * m,
          b = g * n;
        return num(
          `What is the GCF of ${a} and ${b}?`,
          g,
          'List the factors of each number and find the biggest one they share.',
          `${a} = ${g} × ${m} and ${b} = ${g} × ${n}. ${m} and ${n} share no other factors, so GCF = ${g}.`
        );
      }
      let a, b;
      do {
        a = R(2, 12);
        b = R(3, 15);
      } while (a === b);
      const l = lcm(a, b),
        big = Math.max(a, b),
        small = Math.min(a, b),
        mults = [];
      for (let x = big; x <= l; x += big) mults.push(x);
      return num(
        `What is the LCM of ${a} and ${b}?`,
        l,
        `List multiples of ${big} until you reach one that ${small} divides evenly.`,
        `Multiples of ${big}: ${mults.join(', ')}. ${l} ÷ ${small} = ${l / small}, so LCM = ${l}.`
      );
    },
  },
  {
    id: 'g6n5',
    t: 'Integers & Absolute Value',
    std: '6.NS.5–7',
    learn: `<p>Integers include positive numbers, negative numbers, and 0. On a number line, numbers get <b>bigger to the right</b>.</p>
      <p>The <b>opposite</b> of a number is the same distance from 0 on the other side: the opposite of 7 is −7.</p>
      <p><b>Absolute value</b> |n| is the distance from 0, so it's never negative: |−9| = 9.</p>
      <div class="ex"><b>Compare:</b> −8 &lt; −3 because −8 is farther left. Think of temperatures: −8° is colder than −3°.</div>`,
    gen() {
      const t = R(0, 3);
      if (t === 0) {
        const n = RN(-40, 40);
        return num(
          `|${n2s(n)}| = ?`,
          Math.abs(n),
          'Absolute value = distance from zero. Distance is never negative.',
          `${n2s(n)} is ${Math.abs(n)} units from 0, so |${n2s(n)}| = ${Math.abs(n)}.`
        );
      }
      if (t === 1) {
        const n = RN(-40, 40);
        return num(
          `What is the opposite of ${n2s(n)}?`,
          -n,
          'The opposite is on the other side of 0, the same distance away.',
          `The opposite of ${n2s(n)} is ${n2s(-n)}.`
        );
      }
      if (t === 2) {
        const a = R(-20, 20),
          b = R(-20, 20);
        const c = a < b ? '<' : a > b ? '>' : '=';
        return mc(
          `Which symbol makes this true?<br><span class="big">${n2s(a)} ☐ ${n2s(b)}</span>`,
          c,
          ['<', '>', '='],
          'Picture a number line: numbers farther right are bigger.',
          `${n2s(a)} ${c} ${n2s(b)}`
        );
      }
      const set = uniq([R(-25, 25), R(-25, 25), R(-25, 25), R(-25, 25), R(-25, 25)]).slice(0, 4);
      if (set.length < 3) set.push(-30);
      const least = Math.min(...set);
      return mc(
        'Which number is the <b>least</b>?',
        n2s(least),
        set.map(n2s),
        'The least number is farthest left on the number line.',
        `${n2s(least)} is farthest left, so it is least.`
      );
    },
  },
];
