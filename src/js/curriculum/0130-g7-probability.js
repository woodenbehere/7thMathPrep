/* 7th grade: probability, sampling and comparing groups */
const g7s = [
  {
    id: 'g7s1',
    t: 'Probability Basics',
    std: '7.SP.5, 7.SP.7a',
    learn: `<p class="rule">P(event) = favorable outcomes ÷ total outcomes</p>
      <p>Probability is between <b>0</b> (impossible) and <b>1</b> (certain). ½ means equally likely.</p>
      <div class="ex"><b>Example:</b> A bag has 3 red, 5 blue, and 2 green marbles. P(blue) = ${fh(5, 10)} = ${fh(1, 2)}</div>
      <div class="ex">P(not blue) = 1 − ${fh(1, 2)} = ${fh(1, 2)}</div>`,
    gen() {
      const t = R(0, 2);
      if (t < 2) {
        const r = R(1, 9),
          b = R(1, 9),
          g = R(1, 9),
          tot = r + b + g;
        const colors = [
          ['red', r],
          ['blue', b],
          ['green', g],
        ];
        const [cn, cv] = pick(colors);
        if (t === 0)
          return num(
            `A bag has ${r} red, ${b} blue, and ${g} green marbles. You pick one without looking. What is P(${cn})?`,
            F(cv, tot),
            'Favorable ÷ total. Write it as a fraction.',
            `${cv} ${cn} out of ${tot} total → ${fh(cv, tot)}${gcd(cv, tot) > 1 ? ' = ' + fa(F(cv, tot)) : ''}`
          );
        return num(
          `A bag has ${r} red, ${b} blue, and ${g} green marbles. What is P(<b>not</b> ${cn})?`,
          F(tot - cv, tot),
          `Count the marbles that are NOT ${cn}.`,
          `${tot - cv} out of ${tot} → ${fa(F(tot - cv, tot))}`
        );
      }
      const opts = [
        ['0', 'Impossible'],
        [pick(['0.1', '0.2', '0.25']), 'Unlikely'],
        ['0.5', 'Equally likely'],
        [pick(['0.75', '0.8', '0.9']), 'Likely'],
        ['1', 'Certain'],
      ];
      const [v, w] = pick(opts);
      return mc(
        `An event has a probability of ${v}. How would you describe it?`,
        w,
        opts.map(o => o[1]),
        '0 = impossible, ½ = equally likely, 1 = certain.',
        `${v} → ${w.toLowerCase()}.`
      );
    },
  },
  {
    id: 'g7s2',
    t: 'Experimental vs. Theoretical',
    std: '7.SP.6–7',
    learn: `<p><b>Theoretical</b> probability is what <i>should</i> happen. <b>Experimental</b> probability is what <i>did</i> happen in trials.</p>
      <p><b>Predict:</b> expected count = probability × number of trials.</p>
      <div class="ex"><b>Example:</b> Roll a die 120 times. P(4) = ${fh(1, 6)} → expect about 120 × ${fh(1, 6)} = 20 fours.</div>
      <div class="ex"><b>Experimental:</b> Blue came up 18 times in 50 spins → ${fh(18, 50)} = ${fh(9, 25)}</div>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const n = 6 * R(5, 30),
          f = R(1, 6);
        return num(
          `A fair number cube is rolled ${n} times. About how many times should it land on ${f}?`,
          n / 6,
          'P(any one number) = 1/6. Multiply by the number of rolls.',
          `${n} × ${fh(1, 6)} = ${n / 6}`
        );
      }
      if (t === 1) {
        const T = pick([20, 25, 40, 50, 80, 100]),
          S = R(1, T - 1);
        return num(
          `A spinner landed on blue ${S} times in ${T} spins. What is the experimental probability of blue?`,
          F(S, T),
          'Times it happened ÷ total trials.',
          `${fh(S, T)}${gcd(S, T) > 1 ? ' = ' + fa(F(S, T)) : ''}`
        );
      }
      const T = pick([20, 25, 40, 50]),
        S = R(2, T - 2),
        k = pick([2, 4, 5, 10]);
      return num(
        `Blue came up ${S} times in ${T} spins. Predict how many times blue will come up in ${T * k} spins.`,
        S * k,
        'Use the experimental rate: same fraction of a bigger number.',
        `${fh(S, T)} × ${T * k} = ${S * k}`
      );
    },
  },
  {
    id: 'g7s3',
    t: 'Compound Events',
    std: '7.SP.8',
    learn: `<p>A <b>compound event</b> combines two or more events. List the <b>sample space</b> (all outcomes) with a table, list, or tree diagram.</p>
      <p>Counting principle: <b>m choices × n choices = m × n outcomes</b>.</p>
      <div class="ex"><b>Example:</b> Flip a coin and roll a die: 2 × 6 = 12 outcomes. P(heads and 5) = ${fh(1, 12)}</div>
      <div class="ex"><b>Two dice:</b> 36 outcomes. A sum of 7 happens 6 ways → ${fh(6, 36)} = ${fh(1, 6)}</div>`,
    gen() {
      const t = R(0, 3);
      if (t === 0) {
        const s = R(3, 6),
          d = R(2, 5),
          e = R(2, 4);
        return num(
          `A lunch special lets you pick 1 of ${s} sandwiches, 1 of ${d} drinks, and 1 of ${e} sides. How many different meals are possible?`,
          s * d * e,
          'Multiply the number of choices for each part.',
          `${s} × ${d} × ${e} = ${s * d * e}`
        );
      }
      if (t === 1) {
        const f = R(1, 6),
          side = pick(['heads', 'tails']);
        return num(
          `You flip a coin and roll a number cube. What is P(${side} and ${f})?`,
          F(1, 12),
          'How many outcomes are in the sample space? How many are favorable?',
          `2 × 6 = 12 outcomes; only 1 is ${side}-${f} → ${fh(1, 12)}`
        );
      }
      if (t === 2) {
        const s = R(2, 12),
          c = 6 - Math.abs(s - 7);
        return num(
          `You roll two number cubes. What is P(sum = ${s})?`,
          F(c, 36),
          'There are 36 outcomes. Count the pairs that add to ' + s + '.',
          `${c} way${c > 1 ? 's' : ''} out of 36 → ${fh(c, 36)}${gcd(c, 36) > 1 ? ' = ' + fa(F(c, 36)) : ''}`
        );
      }
      const k = pick([3, 4, 5, 8]);
      return num(
        `A spinner has ${k} equal sections numbered 1–${k}. You spin it twice. What is P(1 both times)?`,
        F(1, k * k),
        `${k} × ${k} outcomes. Only one is (1, 1).`,
        `${fh(1, k)} × ${fh(1, k)} = ${fh(1, k * k)}`
      );
    },
  },
  {
    id: 'g7s4',
    t: 'Random Samples & Predictions',
    std: '7.SP.1–2',
    learn: `<p>A <b>random sample</b> gives every member of the population an equal chance to be picked, so it's likely to <b>represent</b> the whole group.</p>
      <p>Use a sample to <b>predict</b>: if 12 of 40 sampled students like pizza best, about ${fh(12, 40)} of all students do.</p>
      <div class="ex"><b>Example:</b> 600 students × ${fh(12, 40)} = 180 students</div>`,
    gen() {
      if (R(0, 2) === 0) {
        const bank = [
          [
            'to learn what students at the school think about the lunch menu',
            '20 students picked by drawing names from a list of all students',
            [
              'The first 20 students in the lunch line',
              '20 members of the football team',
              '20 of your closest friends',
            ],
          ],
          [
            "to estimate how many hours a town's residents watch TV",
            '50 residents chosen at random from the town phone directory',
            ['50 people at a movie theater', '50 people at the gym', '50 people on your street'],
          ],
          [
            'to find the favorite sport of 7th graders',
            'Every 5th 7th grader on an alphabetical list of all 7th graders',
            [
              '7th graders at basketball practice',
              'The 7th graders in one homeroom who volunteer',
              '7th graders who are in the chess club',
            ],
          ],
        ];
        const [goal, a, d] = pick(bank);
        return mc(
          `You want ${goal}. Which sample is the best (random and representative)?`,
          a,
          d,
          'A good sample gives everyone in the population an equal chance to be chosen.',
          `"${a}" gives everyone an equal chance.`
        );
      }
      const n = pick([20, 25, 40, 50]),
        c = R(2, n - 2),
        N = n * R(5, 40);
      const item = pick(['prefer pizza for lunch', 'ride the bus to school', 'have a dog', 'play a sport']);
      return num(
        `In a random sample of ${n} students, ${c} ${item}. Predict how many of the ${N} students at the school ${item}.`,
        (c * N) / n,
        'Write the sample fraction, then multiply by the population.',
        `${fh(c, n)} × ${N} = ${(c * N) / n}`
      );
    },
  },
  {
    id: 'g7s5',
    t: 'Comparing Two Groups',
    std: '7.SP.3–4',
    learn: `<p>To compare two groups, look at <b>center</b> (mean or median) and <b>spread</b> (MAD or IQR).</p>
      <p>When the groups have similar spread, express the gap between means as a <b>multiple of the MAD</b>. A big multiple (like 2 or more) means the groups are noticeably different.</p>
      <div class="ex"><b>Example:</b> Team A mean height 62 in, Team B 68 in, both MAD 3 in. Difference = 6 = 2 × MAD.</div>`,
    gen() {
      const mA = R(50, 80),
        mad = R(2, 6),
        k = R(1, 4),
        mB = mA + mad * k;
      const ctx = pick([
        ['plant heights (cm) in sunlight vs. shade', 'shade plants', 'sunny plants'],
        ['test scores in two classes', 'Class A', 'Class B'],
        ['long-jump distances (in) for two teams', 'Team A', 'Team B'],
      ]);
      if (R(0, 1))
        return num(
          `Comparing ${ctx[0]}: ${ctx[1]} have a mean of ${mA} and ${ctx[2]} have a mean of ${mB}. Both groups have a MAD of ${mad}. The difference in means is how many MADs?`,
          k,
          'Find the difference of the means, then divide by the MAD.',
          `${mB} − ${mA} = ${mB - mA}; ${mB - mA} ÷ ${mad} = ${k}`
        );
      return num(
        `${ctx[1]}: mean ${mA}. ${ctx[2]}: mean ${mB}. What is the difference between the means?`,
        mB - mA,
        'Subtract the smaller mean from the larger.',
        `${mB} − ${mA} = ${mB - mA}`
      );
    },
  },
];
