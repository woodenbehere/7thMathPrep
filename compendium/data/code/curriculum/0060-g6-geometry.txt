/* 6th grade review: area, volume, surface area, coordinate plane */
const g6g = [
  {
    id: 'g6g1',
    t: 'Area of Triangles & Quadrilaterals',
    std: '6.G.1',
    learn: `<ul><li><b>Rectangle / parallelogram:</b> A = b × h</li><li><b>Triangle:</b> A = ½ × b × h (half of a parallelogram)</li><li><b>Trapezoid:</b> A = ½ × (b₁ + b₂) × h</li></ul>
      <p>The height is always <b>perpendicular</b> (makes a square corner) to the base.</p>
      <div class="ex"><b>Example:</b> Triangle with base 10 cm and height 7 cm: ½ × 10 × 7 = 35 cm²</div>`,
    gen() {
      const t = R(0, 2),
        u = pick(['cm', 'in', 'ft', 'm']);
      if (t === 0) {
        const b = R(3, 20),
          h = R(2, 16);
        return num(
          `A triangle has base ${b} ${u} and height ${h} ${u}. What is its area in ${u}²?`,
          (b * h) / 2,
          'A = ½ × base × height',
          `½ × ${b} × ${h} = ${n2s((b * h) / 2)} ${u}²`
        );
      }
      if (t === 1) {
        const b = R(3, 20),
          h = R(2, 15);
        return num(
          `A parallelogram has base ${b} ${u} and height ${h} ${u}. What is its area in ${u}²?`,
          b * h,
          'A = base × height',
          `${b} × ${h} = ${b * h} ${u}²`
        );
      }
      const b1 = R(3, 12),
        b2 = R(b1 + 1, 20),
        h = R(2, 12);
      return num(
        `A trapezoid has bases ${b1} ${u} and ${b2} ${u} and height ${h} ${u}. What is its area in ${u}²?`,
        ((b1 + b2) * h) / 2,
        'A = ½ × (b₁ + b₂) × h',
        `½ × (${b1} + ${b2}) × ${h} = ½ × ${b1 + b2} × ${h} = ${n2s(((b1 + b2) * h) / 2)} ${u}²`
      );
    },
  },
  {
    id: 'g6g2',
    t: 'Volume with Fraction Edges',
    std: '6.G.2',
    learn: `<p>Volume of a rectangular prism: <b>V = l × w × h</b>, measured in cubic units (units³).</p>
      <p>It works the same way when edges are fractions or mixed numbers. Changing ½ to 0.5 can make it easier.</p>
      <div class="ex"><b>Example:</b> 2½ × 4 × 3 = 2.5 × 12 = 30 cubic feet</div>`,
    gen() {
      const L = R(3, 13),
        W = R(2, 8),
        H2 = R(2, 12),
        u = pick(['in', 'ft', 'cm']);
      const v = (L / 2) * W * (H2 / 2);
      return num(
        `A box is ${half(L)} ${u} long, ${W} ${u} wide, and ${half(H2)} ${u} tall. What is its volume in ${u}³?`,
        v,
        'V = l × w × h. Try writing ½ as 0.5.',
        `${n2s(L / 2)} × ${W} × ${n2s(H2 / 2)} = ${n2s(v)} ${u}³`
      );
    },
  },
  {
    id: 'g6g3',
    t: 'Surface Area',
    std: '6.G.4',
    learn: `<p><b>Surface area</b> is the total area of all the faces — like the wrapping paper needed to cover a box.</p>
      <p>A rectangular prism has 3 pairs of matching faces: <b>SA = 2lw + 2lh + 2wh</b></p>
      <p>A cube has 6 identical square faces: <b>SA = 6s²</b></p>
      <div class="ex"><b>Example:</b> 5 × 3 × 2 box: 2(15) + 2(10) + 2(6) = 30 + 20 + 12 = 62 units²</div>`,
    gen() {
      if (R(0, 3) === 0) {
        const s = R(2, 12);
        return num(
          `What is the surface area of a cube with edges of ${s} cm? (cm²)`,
          6 * s * s,
          'A cube has 6 square faces. Find one face, then multiply by 6.',
          `6 × ${s}² = 6 × ${s * s} = ${6 * s * s} cm²`
        );
      }
      const l = R(2, 12),
        w = R(2, 10),
        h = R(2, 10);
      return num(
        `A rectangular prism is ${l} in × ${w} in × ${h} in. What is its surface area in in²?`,
        2 * (l * w + l * h + w * h),
        'SA = 2lw + 2lh + 2wh. Find each pair of faces.',
        `2(${l * w}) + 2(${l * h}) + 2(${w * h}) = ${2 * l * w} + ${2 * l * h} + ${2 * w * h} = ${2 * (l * w + l * h + w * h)} in²`
      );
    },
  },
  {
    id: 'g6g4',
    t: 'Polygons on the Coordinate Plane',
    std: '6.G.3, 6.NS.8',
    learn: `<p>Points are written (x, y): x is left/right, y is up/down.</p>
      <p>If two points have the <b>same y</b>, the distance between them is the difference of the x's. Same x? Subtract the y's.</p>
      <p>If one is negative and one is positive, <b>add the distances from 0</b>.</p>
      <div class="ex"><b>Example:</b> (−3, 4) and (5, 4): distance = 3 + 5 = 8 units</div>`,
    gen() {
      const t = R(0, 2);
      if (t < 2) {
        let a, b;
        do {
          a = R(-10, 10);
          b = R(-10, 10);
        } while (a === b);
        const c = R(-9, 9);
        const pts =
          t === 0
            ? [`(${n2s(a)}, ${n2s(c)})`, `(${n2s(b)}, ${n2s(c)})`]
            : [`(${n2s(c)}, ${n2s(a)})`, `(${n2s(c)}, ${n2s(b)})`];
        return num(
          `How far apart are ${pts[0]} and ${pts[1]}?`,
          Math.abs(a - b),
          `They share the same ${t === 0 ? 'y' : 'x'}, so compare the other coordinate.`,
          `|${n2s(a)} − ${P(b)}| = ${Math.abs(a - b)} units`
        );
      }
      const x1 = R(-8, 2),
        x2 = R(x1 + 2, 9),
        y1 = R(-8, 2),
        y2 = R(y1 + 2, 9);
      return num(
        `A rectangle has vertices (${n2s(x1)}, ${n2s(y1)}), (${n2s(x2)}, ${n2s(y1)}), (${n2s(x2)}, ${n2s(y2)}), (${n2s(x1)}, ${n2s(y2)}). What is its area?`,
        (x2 - x1) * (y2 - y1),
        'Find the length (difference in x) and the width (difference in y), then multiply.',
        `Length = ${x2 - x1}, width = ${y2 - y1}, area = ${(x2 - x1) * (y2 - y1)} units²`
      );
    },
  },
];
