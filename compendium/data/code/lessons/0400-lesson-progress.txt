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
const nextLesson = () => {
  // first the unit worked in most recently, then the first open lesson anywhere
  const u = UNITS.find(x => x.id === S.lastUnit),
    here = u && u.lessons.find(l => !passed(l.id) && unlocked(l.id));
  return here || allLessons().find(l => !passed(l.id) && unlocked(l.id));
};
const unitDone = u => u.lessons.every(l => passed(l.id));
