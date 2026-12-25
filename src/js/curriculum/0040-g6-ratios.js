/* 6th grade review: ratios, unit rates, percent, unit conversion */
const g6r = [
  {
    id: 'g6r1',
    t: 'Ratios & Equivalent Ratios',
    std: '6.RP.1, 6.RP.3a',
    learn: `<p>A <b>ratio</b> compares two amounts: 3 to 2, 3:2, or ${fh(3, 2)}.</p>
      <p><b>Equivalent ratios</b> come from multiplying (or dividing) both parts by the same number. A ratio table helps.</p>
      <div class="ex"><b>Example:</b> 3 cups flour : 2 cups sugar. With 12 cups of flour (×4), use 2 × 4 = 8 cups of sugar.</div>
      ${table(
        [
          ['3', '2'],
          ['6', '4'],
          ['12', '8'],
        ],
        ['Flour', 'Sugar']
      )}`,
    gen() {
      const ctx = pick([
        ['cups of flour', 'cups of sugar', 'A recipe'],
        ['boys', 'girls', 'A club'],
        ['red beads', 'blue beads', 'A bracelet pattern'],
        ['cups of water', 'scoops of drink mix', 'A drink recipe'],
        ['laps', 'minutes', 'A runner'],
      ]);
      const a = R(2, 7),
        b = R(2, 9),
        k = R(2, 8);
      if (R(0, 1))
        return num(
          `${ctx[2]} uses ${a} ${ctx[0]} for every ${b} ${ctx[1]}. How many ${ctx[1]} go with ${a * k} ${ctx[0]}?`,
          b * k,
          `How many times bigger is ${a * k} than ${a}? Multiply the other part by the same number.`,
          `${a * k} ÷ ${a} = ${k}, so ${b} × ${k} = ${b * k}.`
        );
      return num(
        `${ctx[2]} uses ${a} ${ctx[0]} for every ${b} ${ctx[1]}. How many ${ctx[0]} go with ${b * k} ${ctx[1]}?`,
        a * k,
        `Find the scale factor: ${b * k} ÷ ${b}.`,
        `${b * k} ÷ ${b} = ${k}, so ${a} × ${k} = ${a * k}.`
      );
    },
  },
  {
    id: 'g6r2',
    t: 'Unit Rates',
    std: '6.RP.2, 6.RP.3b',
    learn: `<p>A <b>unit rate</b> tells how much for <b>one</b>: price per item, miles per hour, words per minute.</p>
      <p>Divide the total by the number of units.</p>
      <div class="ex"><b>Example:</b> 6 granola bars cost $4.50. $4.50 ÷ 6 = $0.75 per bar.</div>
      <div class="ex"><b>Better buy:</b> compare unit prices. 12 oz for $3.00 is $0.25/oz; 20 oz for $4.40 is $0.22/oz → 20 oz is the better buy.</div>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const n = R(3, 12),
          u = R(25, 450) / 100,
          tot = r2(u * n);
        return num(
          `${n} granola bars cost ${money(tot)}. What is the price per bar (in dollars)?`,
          u,
          'Divide the total cost by the number of bars.',
          `${money(tot)} ÷ ${n} = ${money(u)} per bar`,
          0.005
        );
      }
      if (t === 1) {
        const h = R(2, 6),
          s = R(25, 70);
        return num(
          `A car travels ${s * h} miles in ${h} hours at a steady speed. How many miles per hour?`,
          s,
          'Miles ÷ hours = miles per hour.',
          `${s * h} ÷ ${h} = ${s} mph`
        );
      }
      let o1, o2, p1, p2, u1, u2;
      do {
        o1 = pick([8, 10, 12, 16]);
        o2 = pick([20, 24, 32, 40]);
        u1 = R(15, 40);
        u2 = R(15, 40);
        p1 = (o1 * u1) / 100;
        p2 = (o2 * u2) / 100;
      } while (u1 === u2);
      const A = `${o1} oz for ${money(p1)}`,
        B = `${o2} oz for ${money(p2)}`;
      return mc(
        `Which is the better buy?`,
        u1 < u2 ? A : B,
        [A, B],
        'Find the price per ounce for each one.',
        `${A} → ${money(u1 / 100)}/oz. ${B} → ${money(u2 / 100)}/oz. Lower unit price wins.`
      );
    },
  },
  {
    id: 'g6r3',
    t: 'Intro to Percent',
    std: '6.RP.3c',
    learn: `<p><b>Percent</b> means "per 100." 35% = ${fh(35, 100)} = 0.35.</p>
      <p><b>Part = percent × whole.</b> To find a percent of a number, change the percent to a decimal or fraction and multiply.</p>
      <div class="ex"><b>Example:</b> 25% of 80 = 0.25 × 80 = 20</div>
      <div class="ex"><b>Find the whole:</b> 15 is 25% of what? 15 ÷ 0.25 = 60</div>
      <div class="ex"><b>Find the percent:</b> 9 out of 20 = ${fh(9, 20)} = ${fh(45, 100)} = 45%</div>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const p = pick([5, 10, 20, 25, 40, 50, 60, 75]),
          base = 100 / gcd(p, 100),
          N = base * R(1, Math.floor(200 / base));
        return num(
          `What is ${p}% of ${N}?`,
          (p * N) / 100,
          `Change ${p}% to ${p / 100} and multiply.`,
          `${p / 100} × ${N} = ${(p * N) / 100}`
        );
      }
      if (t === 1) {
        const w = pick([10, 20, 25, 50]),
          part = R(1, w - 1);
        return num(
          `${part} out of ${w} is what percent?`,
          (part / w) * 100,
          `Make an equivalent fraction out of 100.`,
          `${fh(part, w)} = ${fh((part * 100) / w, 100)} = ${(part / w) * 100}%`
        );
      }
      const p = pick([10, 20, 25, 50, 75]),
        base = 100 / gcd(p, 100),
        W = base * R(1, 12),
        part = (p * W) / 100;
      return num(
        `${part} is ${p}% of what number?`,
        W,
        `Whole = part ÷ percent. Divide ${part} by ${p / 100}.`,
        `${part} ÷ ${p / 100} = ${W}`
      );
    },
  },
  {
    id: 'g6r4',
    t: 'Converting Units',
    std: '6.RP.3d',
    learn: `<p>Use a conversion ratio. Going from a <b>bigger unit to a smaller unit</b>, multiply. Going from <b>smaller to bigger</b>, divide.</p>
      <ul><li>1 ft = 12 in · 1 yd = 3 ft</li><li>1 hr = 60 min · 1 min = 60 s</li><li>1 lb = 16 oz · 1 gal = 4 qt</li><li>1 m = 100 cm · 1 kg = 1,000 g</li></ul>
      <div class="ex"><b>Example:</b> 5 ft = 5 × 12 = 60 in. &nbsp; 48 oz = 48 ÷ 16 = 3 lb.</div>`,
    gen() {
      const c = pick([
        ['feet', 'inches', 12, 'foot'],
        ['yards', 'feet', 3, 'yard'],
        ['hours', 'minutes', 60, 'hour'],
        ['pounds', 'ounces', 16, 'pound'],
        ['gallons', 'quarts', 4, 'gallon'],
        ['meters', 'centimeters', 100, 'meter'],
        ['kilograms', 'grams', 1000, 'kilogram'],
        ['minutes', 'seconds', 60, 'minute'],
      ]);
      const x = R(2, 15);
      if (R(0, 1))
        return num(
          `${x} ${c[0]} = how many ${c[1]}?`,
          x * c[2],
          `1 ${c[3]} = ${c[2]} ${c[1]}. Big → small: multiply.`,
          `${x} × ${c[2]} = ${x * c[2]} ${c[1]}`
        );
      return num(
        `${x * c[2]} ${c[1]} = how many ${c[0]}?`,
        x,
        `Small → big: divide by ${c[2]}.`,
        `${x * c[2]} ÷ ${c[2]} = ${x} ${c[0]}`
      );
    },
  },
];
