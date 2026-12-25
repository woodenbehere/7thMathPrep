/* The 16 achievements and the check that awards them */
const ACH = [
  ['first', '🃏', 'First Card', 'Answer your first math fact', () => S.totals.facts >= 1],
  ['f100', '💯', 'Century', 'Answer 100 math facts', () => S.totals.facts >= 100],
  ['f1000', '⚙️', 'Fact Machine', 'Answer 1,000 math facts', () => S.totals.facts >= 1000],
  ['s3', '🔥', 'On a Roll', 'Reach a 3-day streak', () => S.streak.best >= 3],
  ['s7', '📅', 'Week Warrior', 'Reach a 7-day streak', () => S.streak.best >= 7],
  ['s30', '🏆', 'Unstoppable', 'Reach a 30-day streak', () => S.streak.best >= 30],
  ['t1', '✖️', 'Table Tamer', 'Master your first times table', () => mastered() >= 1],
  ['t13', '👑', 'Times Table Champion', 'Master every table 0–12', () => mastered() >= 13],
  ['grid', '🟩', 'Green Grid', 'Get every 0–12 multiplication fact strong', () => gridStrong() >= 169],
  ['sp30', '⚡', 'Lightning', 'Score 30+ in a Speed Round', () => S.speedBest >= 30],
  ['l1', '📘', 'First Lesson', 'Pass your first lesson check', () => allLessons().some(l => passed(l.id))],
  ['perfect', '🎯', 'Flawless', 'Score 5/5 on a lesson check', () => allLessons().some(l => LS(l.id).best === 5)],
  ['unit', '🧩', 'Unit Complete', 'Pass every lesson in a unit', () => UNITS.some(unitDone)],
  [
    'g6',
    '🎒',
    '6th Grade Solid',
    'Finish all 6th grade review units',
    () => UNITS.filter(u => u.grade === 6).every(unitDone),
  ],
  ['g7', '🎓', '7th Grade Ready', 'Finish all 7th grade units', () => UNITS.filter(u => u.grade === 7).every(unitDone)],
  ['rev90', '📝', 'Test Ready', 'Score 90%+ on a Mixed Review', () => S.reviews.some(r => r.pct >= 90)],
];
function checkAch() {
  ACH.forEach(([id, ic, t]) => {
    if (!S.ach[id] && ACH.find(a => a[0] === id)[4]()) {
      S.ach[id] = dstr();
      toast(`${ic} Achievement: ${t}`);
    }
  });
  save();
}
