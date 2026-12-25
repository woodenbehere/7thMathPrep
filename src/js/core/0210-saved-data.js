/* Saved progress: the default record, loading it safely, saving, and the daily streak */
const fresh = () => ({
  name: '',
  created: dstr(),
  streak: { count: 0, best: 0, last: null },
  days: {},
  facts: {},
  tables: {},
  lessons: {},
  drills: {},
  speedBest: 0,
  reviews: [],
  ach: {},
  lastUnit: null, // the unit of the lesson opened most recently, for Up next
  lastBackup: null, // the day of the last export
  backupSnooze: null, // no backup reminder before this day
  settings: {
    lock: true,
    goal: 20,
    flash: { ops: ['mul'], nums: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], mode: 'type', count: 20 },
  },
  totals: { facts: 0, factsRight: 0, problems: 0, problemsRight: 0 },
});
let S,
  loadProblem = false;
try {
  S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch (e) {
  // unreadable: keep a copy of it before starting fresh, so it isn't overwritten by the next save
  try {
    localStorage.setItem(KEY + '.broken', localStorage.getItem(KEY));
  } catch (e2) {}
  loadProblem = true;
  S = fresh();
}
const F0 = fresh();
S.settings = Object.assign(F0.settings, S.settings || {});
S.settings.flash = Object.assign(F0.settings.flash, S.settings.flash || {});
S.totals = Object.assign(F0.totals, S.totals || {});
S.streak = Object.assign(F0.streak, S.streak || {});
let noSave = false; // set just before reloading with other progress (import, reset), so nothing saves over it
const save = () => {
  if (noSave) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
const day = (dk = dstr()) => S.days[dk] || (S.days[dk] = { facts: 0, right: 0, problems: 0 });
const streakNow = () => (S.streak.last === dstr() || S.streak.last === yday() ? S.streak.count : 0);
/* the daily goal: S.settings.goal math facts, or half that many lesson problems */
const goalProblems = () => Math.ceil(S.settings.goal / 2);
const goalMet = d => d.facts >= S.settings.goal || d.problems >= goalProblems();
const goalPct = d => Math.min(100, Math.max(d.facts / S.settings.goal, d.problems / goalProblems()) * 100);
/* counts the day dk (today unless a session started before midnight) once its goal is met */
function bumpStreak(dk = dstr()) {
  const d = S.days[dk];
  if (!d || !goalMet(d) || (S.streak.last && S.streak.last >= dk)) return;
  const before = new Date(dk + 'T12:00:00');
  before.setDate(before.getDate() - 1);
  S.streak.count = S.streak.last === dstr(before) ? S.streak.count + 1 : 1;
  S.streak.last = dk;
  S.streak.best = Math.max(S.streak.best, S.streak.count);
  toast(`🔥 Daily goal done! ${S.streak.count}-day streak`);
  confetti();
  const sk = document.querySelector('.streak');
  if (sk) sk.textContent = '🔥 ' + S.streak.count;
}
