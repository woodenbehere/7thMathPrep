/* The 11 units in order, and an index of every lesson by id */
const UNITS = [
  { id: 'g6n', grade: 6, t: 'Numbers & Operations', ic: '🔢', lessons: g6n },
  { id: 'g6r', grade: 6, t: 'Ratios & Rates', ic: '⚖️', lessons: g6r },
  { id: 'g6e', grade: 6, t: 'Expressions & Equations', ic: '🧮', lessons: g6e },
  { id: 'g6g', grade: 6, t: 'Geometry', ic: '📐', lessons: g6g },
  { id: 'g6d', grade: 6, t: 'Data & Statistics', ic: '📊', lessons: g6d },
  { id: 'g7n', grade: 7, t: 'Rational Numbers', ic: '➕', lessons: g7n },
  { id: 'g7p', grade: 7, t: 'Proportional Relationships', ic: '📈', lessons: g7p },
  { id: 'g7c', grade: 7, t: 'Percents', ic: '💲', lessons: g7c },
  { id: 'g7e', grade: 7, t: 'Expressions & Equations', ic: '🟰', lessons: g7e },
  { id: 'g7g', grade: 7, t: 'Geometry', ic: '⭕', lessons: g7g },
  { id: 'g7s', grade: 7, t: 'Probability & Statistics', ic: '🎲', lessons: g7s },
];
const LESSONS = {};
UNITS.forEach(u =>
  u.lessons.forEach((l, i) => {
    l.unit = u.id;
    l.idx = i;
    LESSONS[l.id] = l;
  })
);
