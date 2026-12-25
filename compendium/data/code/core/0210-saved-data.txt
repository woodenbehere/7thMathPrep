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
  settings: {
    lock: true,
    goal: 20,
    flash: { ops: ['mul'], nums: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], mode: 'type', count: 20 },
  },
  totals: { facts: 0, factsRight: 0, problems: 0, problemsRight: 0 },
});
let S;
try {
  S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch (e) {
  S = fresh();
}
const F0 = fresh();
S.settings = Object.assign(F0.settings, S.settings || {});
S.settings.flash = Object.assign(F0.settings.flash, S.settings.flash || {});
S.totals = Object.assign(F0.totals, S.totals || {});
S.streak = Object.assign(F0.streak, S.streak || {});
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
const day = () => S.days[dstr()] || (S.days[dstr()] = { facts: 0, right: 0, problems: 0 });
const streakNow = () => (S.streak.last === dstr() || S.streak.last === yday() ? S.streak.count : 0);
function bumpStreak() {
  if (day().facts < S.settings.goal || S.streak.last === dstr()) return;
  S.streak.count = S.streak.last === yday() ? S.streak.count + 1 : 1;
  S.streak.last = dstr();
  S.streak.best = Math.max(S.streak.best, S.streak.count);
  toast(`🔥 Daily goal done! ${S.streak.count}-day streak`);
  confetti();
  const sk = document.querySelector('.streak');
  if (sk) sk.textContent = '🔥 ' + S.streak.count;
}
