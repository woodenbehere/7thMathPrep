/* 7th grade: scale, triangles, angles, circles, area and volume, cross sections */
const g7g = [
  {
    id: 'g7g1',
    t: 'Scale Drawings',
    std: '7.G.1',
    learn: `<p>A <b>scale</b> compares drawing length to actual length, like 1 in : 8 ft.</p>
      <ul><li><b>Drawing → actual:</b> multiply by the scale.</li><li><b>Actual → drawing:</b> divide by the scale.</li></ul>
      <div class="ex"><b>Example:</b> Scale 1 in : 8 ft. A wall is 3.5 in on the plan → 3.5 × 8 = 28 ft</div>`,
    gen() {
      const s = pick([2, 4, 5, 8, 10, 12, 20, 25]),
        d = R(2, 16) / 2;
      if (R(0, 1))
        return num(
          `A floor plan uses the scale 1 in : ${s} ft. A room is ${n2s(d)} in long on the plan. How long is the real room (ft)?`,
          d * s,
          `Each inch is ${s} feet. Multiply.`,
          `${n2s(d)} × ${s} = ${n2s(d * s)} ft`
        );
      const k = pick([10, 25, 50, 100]),
        cm = R(2, 20) / 2;
      return num(
        `A map uses the scale 1 cm : ${k} km. Two towns are ${n2s(cm * k)} km apart. How far apart are they on the map (cm)?`,
        cm,
        `Divide the real distance by ${k}.`,
        `${n2s(cm * k)} ÷ ${k} = ${n2s(cm)} cm`
      );
    },
  },
  {
    id: 'g7g2',
    t: 'Triangles',
    std: '7.G.2',
    learn: `<p>The three angles of any triangle add up to <b>180°</b>.</p>
      <p><b>Triangle Inequality:</b> any two sides must add up to <b>more</b> than the third side, or the sides can't connect.</p>
      <div class="ex">3, 4, 5 → 3 + 4 &gt; 5 ✓ makes a triangle · 2, 3, 6 → 2 + 3 = 5 &lt; 6 ✗ no triangle</div>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const a = R(20, 100),
          b = R(20, 150 - a);
        return num(
          `A triangle has angles of ${a}° and ${b}°. What is the third angle (degrees)?`,
          180 - a - b,
          'All three angles add to 180°.',
          `180 − ${a} − ${b} = ${180 - a - b}°`
        );
      }
      if (t === 1) {
        const a = R(15, 75);
        return num(
          `A right triangle has one angle of ${a}°. What is the other acute angle (degrees)?`,
          90 - a,
          'The right angle is 90°, so the other two add to 90°.',
          `180 − 90 − ${a} = ${90 - a}°`
        );
      }
      let a = R(2, 12),
        b = R(2, 12),
        c;
      const valid = R(0, 1);
      c = valid ? R(Math.abs(a - b) + 1, a + b - 1) : a + b + R(0, 4);
      const sides = shuffle([a, b, c]),
        mx = Math.max(...sides),
        rest = sides.reduce((x, y) => x + y, 0) - mx;
      const ok = rest > mx;
      return mc(
        `Can sides of ${sides.join(', ')} make a triangle?`,
        ok ? 'Yes' : 'No',
        ['Yes', 'No'],
        'Do the two shorter sides add up to more than the longest side?',
        `${rest} ${ok ? '>' : '≤'} ${mx}, so ${ok ? 'yes' : 'no'}.`
      );
    },
  },
  {
    id: 'g7g3',
    t: 'Angle Relationships',
    std: '7.G.5',
    learn: `<ul><li><b>Complementary</b> angles add to <b>90°</b>.</li><li><b>Supplementary</b> angles add to <b>180°</b> (they form a straight line).</li><li><b>Vertical</b> angles (across from each other where two lines cross) are <b>equal</b>.</li></ul>
      <div class="ex"><b>Example:</b> (3x + 10)° and 50° are supplementary → 3x + 10 + 50 = 180 → 3x = 120 → x = 40</div>`,
    gen() {
      const t = R(0, 4);
      if (t === 0) {
        const a = R(5, 85);
        return num(
          `What is the complement of a ${a}° angle (degrees)?`,
          90 - a,
          'Complementary angles add to 90°.',
          `90 − ${a} = ${90 - a}°`
        );
      }
      if (t === 1) {
        const a = R(5, 175);
        return num(
          `What is the supplement of a ${a}° angle (degrees)?`,
          180 - a,
          'Supplementary angles add to 180°.',
          `180 − ${a} = ${180 - a}°`
        );
      }
      if (t === 2) {
        const a = R(10, 170);
        return num(
          `Two lines cross. One angle is ${a}°. What is its vertical angle (degrees)?`,
          a,
          'Vertical angles are equal.',
          `Vertical angles match: ${a}°`
        );
      }
      if (t === 3) {
        let x, p, q, A;
        do {
          x = R(5, 30);
          p = R(2, 5);
          q = R(0, 20);
          A = p * x + q;
        } while (A >= 170);
        return num(
          `Two angles are supplementary. One measures (${lin(p, q)})° and the other measures ${180 - A}°. Find x.`,
          x,
          'Add them and set the sum equal to 180.',
          `${lin(p, q)} + ${180 - A} = 180 → ${term(p, 'x')} = ${A - q} → x = ${x}`
        );
      }
      let x, p, q, A;
      do {
        x = R(3, 20);
        p = R(2, 5);
        q = R(0, 15);
        A = p * x + q;
      } while (A >= 88);
      return num(
        `Two angles are complementary. One is (${lin(p, q)})° and the other is ${90 - A}°. Find x.`,
        x,
        'Complementary → they add to 90.',
        `${lin(p, q)} + ${90 - A} = 90 → ${term(p, 'x')} = ${A - q} → x = ${x}`
      );
    },
  },
  {
    id: 'g7g4',
    t: 'Circles',
    std: '7.G.4',
    learn: `<p><b>Diameter</b> d = 2 × radius r. Use π ≈ 3.14.</p>
      <ul><li><b>Circumference</b> (distance around): C = πd = 2πr</li><li><b>Area:</b> A = πr²</li></ul>
      <div class="ex"><b>Example:</b> r = 5 cm → C = 2 × 3.14 × 5 = 31.4 cm; A = 3.14 × 25 = 78.5 cm²</div>
      <p>Round answers to the nearest hundredth.</p>`,
    gen() {
      const t = R(0, 3),
        tol = a => Math.max(0.02, Math.abs(a) * 0.003);
      if (t === 0) {
        const d = R(2, 30),
          a = r2(3.14 * d);
        return num(
          `A circle has a diameter of ${d} cm. Find its circumference. (Use 3.14)`,
          a,
          'C = π × d',
          `3.14 × ${d} = ${n2s(a)} cm`,
          tol(a)
        );
      }
      if (t === 1) {
        const r = R(2, 15),
          a = r2(2 * 3.14 * r);
        return num(
          `A circle has a radius of ${r} in. Find its circumference. (Use 3.14)`,
          a,
          'C = 2 × π × r',
          `2 × 3.14 × ${r} = ${n2s(a)} in`,
          tol(a)
        );
      }
      if (t === 2) {
        const r = R(2, 15),
          a = r2(3.14 * r * r);
        return num(
          `A circle has a radius of ${r} m. Find its area. (Use 3.14)`,
          a,
          'A = π × r². Square the radius first.',
          `3.14 × ${r}² = 3.14 × ${r * r} = ${n2s(a)} m²`,
          tol(a)
        );
      }
      const d = R(2, 30);
      return num(
        `A circular table has a circumference of ${n2s(r2(3.14 * d))} in. What is its diameter (in)? (Use 3.14)`,
        d,
        'C = πd, so d = C ÷ π.',
        `${n2s(r2(3.14 * d))} ÷ 3.14 = ${d} in`,
        0.05
      );
    },
  },
  {
    id: 'g7g5',
    t: 'Area & Volume of Shapes',
    std: '7.G.6',
    learn: `<p><b>Volume of any prism = area of the base × height (length).</b></p>
      <ul><li>Rectangular prism: V = l × w × h</li><li>Triangular prism: V = (½ × b × h) × length</li></ul>
      <p><b>Composite figures:</b> split the shape into rectangles and triangles, find each area, and add.</p>
      <div class="ex"><b>Example:</b> A triangular prism with triangle base 6, height 4, and length 10: V = (½ × 6 × 4) × 10 = 120 units³</div>`,
    gen() {
      const t = R(0, 2);
      if (t === 0) {
        const b = R(2, 12),
          h = R(2, 10),
          l = R(3, 15);
        return num(
          `A triangular prism has a triangular base with base ${b} ft and height ${h} ft. The prism is ${l} ft long. What is its volume (ft³)?`,
          ((b * h) / 2) * l,
          'Find the area of the triangle, then multiply by the length.',
          `½ × ${b} × ${h} = ${n2s((b * h) / 2)}; × ${l} = ${n2s(((b * h) / 2) * l)} ft³`
        );
      }
      if (t === 1) {
        const L = R(4, 16),
          W = R(3, 10),
          h = R(2, 8);
        return num(
          `A house-shaped figure is a ${L} × ${W} rectangle with a triangle on top. The triangle has base ${L} and height ${h}. What is the total area?`,
          L * W + (L * h) / 2,
          'Area of rectangle + area of triangle.',
          `${L} × ${W} = ${L * W}; ½ × ${L} × ${h} = ${n2s((L * h) / 2)}; total = ${n2s(L * W + (L * h) / 2)} units²`
        );
      }
      const l = R(2, 12),
        w = R(2, 10),
        h = R(2, 12);
      return num(
        `A box has a volume of ${l * w * h} cm³. It is ${l} cm long and ${w} cm wide. How tall is it (cm)?`,
        h,
        'V = l × w × h, so h = V ÷ (l × w).',
        `${l * w * h} ÷ (${l} × ${w}) = ${l * w * h} ÷ ${l * w} = ${h} cm`
      );
    },
  },
  {
    id: 'g7g6',
    t: 'Cross Sections',
    std: '7.G.3',
    learn: `<p>A <b>cross section</b> is the 2-D shape you see when you slice straight through a 3-D solid.</p>
      <ul><li>Slicing a prism <b>parallel to its base</b> → a copy of the base shape.</li><li>Slicing a cylinder parallel to the base → circle; straight down through the center → rectangle.</li><li>Slicing a pyramid or cone <b>straight down through the top point</b> → triangle.</li></ul>`,
    gen() {
      const bank = [
        ['A rectangular prism is sliced parallel to its base.', 'Rectangle', ['Triangle', 'Circle', 'Trapezoid']],
        ['A cube is sliced parallel to one of its faces.', 'Square', ['Triangle', 'Circle', 'Pentagon']],
        ['A cylinder is sliced parallel to its base.', 'Circle', ['Rectangle', 'Triangle', 'Square']],
        [
          'A cylinder is sliced straight down through its center, perpendicular to its base.',
          'Rectangle',
          ['Circle', 'Triangle', 'Pentagon'],
        ],
        ['A cone is sliced parallel to its base.', 'Circle', ['Triangle', 'Rectangle', 'Square']],
        [
          'A cone is sliced straight down through its tip, perpendicular to its base.',
          'Triangle',
          ['Circle', 'Rectangle', 'Square'],
        ],
        ['A square pyramid is sliced parallel to its base.', 'Square', ['Triangle', 'Circle', 'Pentagon']],
        [
          'A square pyramid is sliced straight down through its top point, perpendicular to its base.',
          'Triangle',
          ['Square', 'Circle', 'Pentagon'],
        ],
        ['A triangular prism is sliced parallel to its triangular base.', 'Triangle', ['Square', 'Circle', 'Pentagon']],
      ];
      const [q, a, d] = pick(bank);
      return mc(
        `${q} What shape is the cross section?`,
        a,
        d,
        'Picture cutting it with a knife and looking at the flat face you made.',
        `The cut face is a ${a.toLowerCase()}.`
      );
    },
  },
];
