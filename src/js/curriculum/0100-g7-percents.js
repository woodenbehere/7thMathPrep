/* 7th grade: percents, tax, tips, markups, interest, percent error */
const g7c = [
  {
    id: 'g7c1',
    t: 'Percent Problems',
    std: '7.RP.3',
    learn: `<p class="rule">part = percent × whole</p>
      <ul><li><b>Find the part:</b> 35% of 80 → 0.35 × 80 = 28</li><li><b>Find the whole:</b> 18 is 40% of what? → 18 ÷ 0.40 = 45</li><li><b>Find the percent:</b> 45 is what % of 60? → 45 ÷ 60 = 0.75 = 75%</li></ul>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const p = R(1, 19) * 5,
          N = R(2, 40) * 4;
        return num(
          `What is ${p}% of ${N}?`,
          r2((p * N) / 100),
          `Change ${p}% to ${p / 100} and multiply.`,
          `${p / 100} × ${N} = ${n2s(r2((p * N) / 100))}`,
          0.005
        );
      }
      if (t === 1) {
        const p = pick([5, 10, 12, 15, 20, 25, 30, 40, 60, 75, 80]),
          W = R(4, 50) * 4,
          part = r2((p * W) / 100);
        return num(
          `${n2s(part)} is ${p}% of what number?`,
          W,
          `Whole = part ÷ percent (as a decimal).`,
          `${n2s(part)} ÷ ${p / 100} = ${W}`,
          0.01
        );
      }
      const w = pick([8, 16, 20, 25, 40, 50, 80, 200]),
        part = R(1, w - 1);
      return num(
        `${part} is what percent of ${w}?`,
        (part / w) * 100,
        'Percent = part ÷ whole × 100.',
        `${part} ÷ ${w} = ${n2s(part / w)} = ${n2s((part / w) * 100)}%`,
        0.01
      );
    },
  },
  {
    id: 'g7c2',
    t: 'Tax, Tips & Commission',
    std: '7.RP.3',
    learn: `<p>All three are a <b>percent of an amount</b>:</p>
      <ul><li><b>Sales tax</b> is added to the price.</li><li><b>Tip</b> is added to the bill.</li><li><b>Commission</b> is money a salesperson earns from their sales.</li></ul>
      <div class="ex"><b>Example:</b> $40 meal, 20% tip → 0.20 × 40 = $8 tip; total $48.</div>
      <p>Shortcut: total with 8% tax = price × 1.08.</p><p>Round money to the nearest cent.</p>`,
    gen() {
      const t = R(0, 4);
      if (t < 2) {
        const pc = R(500, 15000),
          rate = pick([4, 5, 6, 7, 8, 9, 9.5, 8.5]),
          tax = Math.round((pc * rate) / 100) / 100;
        if (t === 0)
          return num(
            `A jacket costs ${money(pc / 100)}. The sales tax is ${rate}%. How much is the tax (in dollars)?`,
            tax,
            `Multiply the price by ${rate / 100}.`,
            `${money(pc / 100)} × ${rate / 100} ≈ ${money(tax)}`,
            0.011
          );
        return num(
          `A game costs ${money(pc / 100)}. With ${rate}% sales tax, what is the total (in dollars)?`,
          r2(pc / 100 + tax),
          `Find the tax, then add it. Or multiply by ${1 + rate / 100}.`,
          `Tax ≈ ${money(tax)}; total = ${money(r2(pc / 100 + tax))}`,
          0.011
        );
      }
      if (t < 4) {
        const bc = R(1500, 9000),
          rate = pick([15, 18, 20, 22]),
          tip = Math.round((bc * rate) / 100) / 100;
        if (t === 2)
          return num(
            `Dinner costs ${money(bc / 100)}. You leave a ${rate}% tip. How much is the tip (in dollars)?`,
            tip,
            `Multiply the bill by ${rate / 100}.`,
            `${money(bc / 100)} × ${rate / 100} ≈ ${money(tip)}`,
            0.011
          );
        return num(
          `A bill is ${money(bc / 100)}. What is the total with a ${rate}% tip (in dollars)?`,
          r2(bc / 100 + tip),
          'Find the tip and add it to the bill.',
          `Tip ≈ ${money(tip)}; total = ${money(r2(bc / 100 + tip))}`,
          0.011
        );
      }
      const s = R(10, 90) * 100,
        rate = pick([3, 4, 5, 6, 8, 10, 12]);
      return num(
        `A salesperson earns ${rate}% commission. She sells $${s.toLocaleString()} worth of furniture. How much commission does she earn (in dollars)?`,
        (s * rate) / 100,
        `Multiply the sales by ${rate / 100}.`,
        `${s} × ${rate / 100} = ${money((s * rate) / 100)}`,
        0.005
      );
    },
  },
  {
    id: 'g7c3',
    t: 'Markups & Markdowns',
    std: '7.RP.3',
    learn: `<p>A <b>markup</b> increases the price (a store's cost → selling price). A <b>markdown</b> or <b>discount</b> decreases it.</p>
      <ul><li>25% off → you pay 75%: price × 0.75</li><li>40% markup → price × 1.40</li></ul>
      <div class="ex"><b>Example:</b> $60 shoes, 25% off → 60 × 0.75 = $45</div>
      <div class="ex"><b>Percent off:</b> $60 → $45 is a $15 discount; 15 ÷ 60 = 25% off</div>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const p = R(10, 200),
          d = pick([10, 15, 20, 25, 30, 40, 50]);
        return num(
          `Shoes cost $${p}. They are on sale for ${d}% off. What is the sale price (in dollars)?`,
          r2((p * (100 - d)) / 100),
          `You pay ${100 - d}% of the price.`,
          `${p} × ${(100 - d) / 100} = ${money(r2((p * (100 - d)) / 100))}`,
          0.011
        );
      }
      if (t === 1) {
        const c = R(5, 80),
          m = pick([20, 25, 40, 50, 60, 75, 100]);
        return num(
          `A store buys a lamp for $${c} and marks it up ${m}%. What is the selling price (in dollars)?`,
          r2((c * (100 + m)) / 100),
          `Selling price = cost × ${(100 + m) / 100}.`,
          `${c} × ${(100 + m) / 100} = ${money(r2((c * (100 + m)) / 100))}`,
          0.011
        );
      }
      const p = R(2, 15) * 20,
        d = R(1, 15) * 5,
        s = (p * (100 - d)) / 100;
      return num(
        `A $${p} jacket is on sale for $${s}. What percent is the discount?`,
        d,
        'Find the amount off, then divide by the original price.',
        `${p} − ${s} = ${p - s}; ${p - s} ÷ ${p} = ${d / 100} = ${d}%`
      );
    },
  },
  {
    id: 'g7c4',
    t: 'Percent Increase & Decrease',
    std: '7.RP.3',
    learn: `<p class="rule">percent change = amount of change ÷ original × 100</p>
      <p>Always divide by the <b>original</b> (starting) amount.</p>
      <div class="ex"><b>Example:</b> 80 → 100: change is 20; 20 ÷ 80 = 0.25 → 25% increase</div>
      <div class="ex"><b>Example:</b> 50 → 35: change is 15; 15 ÷ 50 = 0.30 → 30% decrease</div>`,
    gen() {
      const o = R(1, 20) * 20,
        p = R(1, 16) * 5,
        up = R(0, 1);
      const n = (o * (100 + (up ? p : -p))) / 100;
      if (R(0, 2) === 0)
        return num(
          `A price of $${o} ${up ? 'increases' : 'decreases'} by ${p}%. What is the new price (in dollars)?`,
          n,
          `${up ? 'Add' : 'Subtract'} ${p}% of ${o}.`,
          `${p}% of ${o} = ${(o * p) / 100}; ${o} ${up ? '+' : '−'} ${(o * p) / 100} = ${n}`
        );
      return num(
        `A school's enrollment went from ${o} to ${n} students. What is the percent ${up ? 'increase' : 'decrease'}?`,
        p,
        'Find the change, then divide by the ORIGINAL amount.',
        `Change = ${Math.abs(n - o)}; ${Math.abs(n - o)} ÷ ${o} = ${p / 100} = ${p}%`
      );
    },
  },
  {
    id: 'g7c5',
    t: 'Simple Interest',
    std: '7.RP.3',
    learn: `<p class="rule">I = P × r × t</p>
      <p><b>P</b> = principal (starting money), <b>r</b> = yearly rate as a decimal, <b>t</b> = time in years.</p>
      <div class="ex"><b>Example:</b> $500 at 4% for 3 years: I = 500 × 0.04 × 3 = $60. Total = $560.</div>`,
    gen() {
      const Pp = R(2, 50) * 100,
        r = pick([2, 2.5, 3, 4, 5, 6]),
        t = R(1, 6),
        I = r2((Pp * r * t) / 100);
      if (R(0, 1))
        return num(
          `You deposit $${Pp} in an account that earns ${r}% simple interest per year. How much interest after ${t} year${t > 1 ? 's' : ''} (in dollars)?`,
          I,
          'I = P × r × t. Write the rate as a decimal.',
          `${Pp} × ${r / 100} × ${t} = ${money(I)}`,
          0.005
        );
      return num(
        `You borrow $${Pp} at ${r}% simple interest for ${t} year${t > 1 ? 's' : ''}. What is the total you pay back (in dollars)?`,
        r2(Pp + I),
        'Find the interest with I = Prt, then add the principal.',
        `I = ${money(I)}; total = ${Pp} + ${n2s(I)} = ${money(r2(Pp + I))}`,
        0.005
      );
    },
  },
  {
    id: 'g7c6',
    t: 'Percent Error',
    std: '7.RP.3',
    learn: `<p class="rule">percent error = |estimate − actual| ÷ actual × 100</p>
      <p>It tells how far off a guess or measurement was compared with the real value.</p>
      <div class="ex"><b>Example:</b> You guessed 120 jellybeans; there were 150. |120 − 150| = 30; 30 ÷ 150 = 0.2 → 20% error</div>`,
    gen() {
      const a = R(2, 25) * 20,
        p = R(1, 10) * 5,
        est = (a * (100 + (R(0, 1) ? p : -p))) / 100;
      const ctx = pick([
        [`Jo estimated there were ${est} jellybeans in a jar. There were actually ${a}.`],
        [`A coach guessed ${est} fans would come. Actually, ${a} came.`],
        [`Sam estimated the hallway was ${est} inches long. It measured ${a} inches.`],
      ]);
      return num(
        `${ctx[0]} What is the percent error?`,
        p,
        'Find the difference, divide by the ACTUAL value, × 100.',
        `|${est} − ${a}| = ${Math.abs(est - a)}; ${Math.abs(est - a)} ÷ ${a} = ${p / 100} → ${p}%`
      );
    },
  },
];
