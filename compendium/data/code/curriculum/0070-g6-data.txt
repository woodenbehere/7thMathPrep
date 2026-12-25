/* 6th grade review: dot plots, centre and spread, statistical questions */
const dotPlot = (lo, counts) =>
  `<div class="dot"><div class="dotcols">${counts.map(c => `<div class="dc">${'<i></i>'.repeat(c)}</div>`).join('')}</div><div class="dotax">${counts.map((_, i) => `<span>${lo + i}</span>`).join('')}</div></div>`;
const g6d = [
  {
    id: 'g6d1',
    t: 'Mean, Median, Mode, Range',
    std: '6.SP.3, 6.SP.5c',
    learn: `<ul><li><b>Mean</b> (average): add the values, divide by how many there are.</li><li><b>Median:</b> the middle value when they're in order.</li><li><b>Mode:</b> the value that shows up most.</li><li><b>Range:</b> biggest − smallest.</li></ul>
      <div class="ex"><b>Data:</b> 4, 8, 6, 8, 9 → in order: 4, 6, 8, 8, 9<br>Mean = 35 ÷ 5 = 7 · Median = 8 · Mode = 8 · Range = 9 − 4 = 5</div>`,
    gen() {
      const n = pick([5, 7]);
      const t = R(0, 3);
      let data;
      if (t === 0) {
        const m = R(8, 25);
        let ok = false;
        while (!ok) {
          data = Array.from({ length: n - 1 }, () => R(m - 7, m + 7));
          const last = m * n - data.reduce((a, b) => a + b, 0);
          if (last > 0 && last < 45) {
            data.push(last);
            ok = true;
          }
        }
        return num(
          `Find the <b>mean</b>: ${shuffle(data).join(', ')}`,
          m,
          'Add all the values, then divide by how many there are.',
          `Sum = ${m * n}; ${m * n} ÷ ${n} = ${m}`
        );
      }
      if (t === 1) {
        data = Array.from({ length: n }, () => R(1, 40));
        const s = data.slice().sort((a, b) => a - b);
        return num(
          `Find the <b>median</b>: ${data.join(', ')}`,
          s[(n - 1) / 2],
          'Put the numbers in order and find the middle one.',
          `In order: ${s.join(', ')} → median = ${s[(n - 1) / 2]}`
        );
      }
      if (t === 2) {
        const vals = uniq(Array.from({ length: 12 }, () => R(1, 30))).slice(0, n - 1);
        const md = pick(vals);
        data = shuffle([...vals, md]);
        return num(
          `Find the <b>mode</b>: ${data.join(', ')}`,
          md,
          'Which value appears most often?',
          `${md} appears twice; every other value appears once.`
        );
      }
      data = Array.from({ length: n }, () => R(1, 60));
      return num(
        `Find the <b>range</b>: ${data.join(', ')}`,
        Math.max(...data) - Math.min(...data),
        'Largest value − smallest value.',
        `${Math.max(...data)} − ${Math.min(...data)} = ${Math.max(...data) - Math.min(...data)}`
      );
    },
  },
  {
    id: 'g6d2',
    t: 'Measuring Spread (IQR & MAD)',
    std: '6.SP.5c',
    learn: `<p><b>Interquartile range (IQR)</b> = Q3 − Q1. Q1 is the median of the lower half; Q3 is the median of the upper half. It tells how spread out the middle half of the data is.</p>
      <p><b>Mean absolute deviation (MAD)</b> = the average distance of each value from the mean.</p>
      <div class="ex"><b>MAD example:</b> 6, 10, 12, 16 → mean 11. Distances: 5, 1, 1, 5 → MAD = 12 ÷ 4 = 3</div>
      <div class="ex"><b>IQR example:</b> 2, 4, 5, 7 | 8, 9, 11, 14 → Q1 = 4.5, Q3 = 10 → IQR = 5.5</div>`,
    gen() {
      if (R(0, 1)) {
        const m = R(10, 30),
          a = R(1, 6),
          b = R(1, 8);
        const v = shuffle([m - a, m + a, m - b, m + b]);
        return num(
          `Find the <b>MAD</b> (mean absolute deviation): ${v.join(', ')}`,
          (a + b) / 2,
          'Find the mean, then the distance of each value from it, then average those distances.',
          `Mean = ${m}. Distances: ${a}, ${a}, ${b}, ${b}. MAD = ${2 * a + 2 * b} ÷ 4 = ${n2s((a + b) / 2)}`
        );
      }
      const d = Array.from({ length: 8 }, () => R(1, 50));
      const s = d.slice().sort((a, b) => a - b);
      const q1 = (s[1] + s[2]) / 2,
        q3 = (s[5] + s[6]) / 2;
      return num(
        `Find the <b>IQR</b>: ${d.join(', ')}`,
        q3 - q1,
        'Order the data. Split into a lower 4 and upper 4. Find the median of each half.',
        `Ordered: ${s.join(', ')}. Q1 = ${n2s(q1)}, Q3 = ${n2s(q3)}, IQR = ${n2s(q3 - q1)}`
      );
    },
  },
  {
    id: 'g6d3',
    t: 'Statistical Questions & Dot Plots',
    std: '6.SP.1, 6.SP.4',
    learn: `<p>A <b>statistical question</b> expects answers that vary. "How tall are the students in my class?" is statistical; "How tall is the flagpole?" is not.</p>
      <p>A <b>dot plot</b> shows each data value as a dot above a number line. The tallest stack is the mode.</p>
      ${dotPlot(3, [1, 3, 4, 2, 1])}`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const yes = pick([
          'How many hours do students in my class sleep on school nights?',
          'How tall are the players on the school basketball team?',
          'How many pets do families on our street have?',
          'How long does it take students to get to school?',
        ]);
        const no = shuffle([
          'How tall is the school flagpole?',
          'How many days are in March?',
          'How old is my math teacher?',
          'How many pets does my family have?',
          'What time does school start?',
        ]).slice(0, 3);
        return mc(
          'Which one is a <b>statistical question</b>?',
          yes,
          no,
          'A statistical question expects many different answers.',
          `"${yes}" will get answers that vary.`
        );
      }
      const lo = R(1, 10);
      let counts;
      do {
        counts = Array.from({ length: 6 }, () => R(0, 5));
      } while (counts.filter(c => c === Math.max(...counts)).length !== 1);
      const total = counts.reduce((a, b) => a + b, 0);
      if (t === 1)
        return num(
          `How many data values are in this dot plot?${dotPlot(lo, counts)}`,
          total,
          'Count every dot.',
          `${counts.join(' + ')} = ${total}`
        );
      const mi = counts.indexOf(Math.max(...counts));
      return num(
        `What is the <b>mode</b> of this dot plot?${dotPlot(lo, counts)}`,
        lo + mi,
        'The mode has the tallest stack of dots.',
        `The tallest stack is above ${lo + mi}.`
      );
    },
  },
];
