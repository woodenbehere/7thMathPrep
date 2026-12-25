/* Lesson progress: passed, unlocked, next lesson, unit complete */
const LS = id => S.lessons[id] || {};
const passed = id => !!LS(id).passed;
function unlocked(id) {
  const l = LESSONS[id];
  if (!S.settings.lock || l.idx === 0) return true;
  const u = UNITS.find(x => x.id === l.unit);
  return passed(u.lessons[l.idx - 1].id);
}
const allLessons = () => UNITS.flatMap(u => u.lessons);
const nextLesson = () => allLessons().find(l => !passed(l.id) && unlocked(l.id));
const unitDone = u => u.lessons.every(l => passed(l.id));
