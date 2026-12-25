/* Flash card and daily-facts sessions */
V.flash = () => {
  const daily = route.preset === 'daily';
  header(daily ? 'Daily Facts' : 'Flash Cards');
  const f = S.settings.flash;
  const ops = daily ? ['mul', 'div', 'add', 'sub'] : f.ops,
    nums = daily ? Array.from({ length: 13 }, (_, i) => i) : f.nums;
  let list = factList(ops, nums);
  if (daily) list = list.filter(k => k.startsWith('mul') || k.startsWith('div') || Math.random() < 0.25);
  let last = null;
  runFacts({
    total: daily ? S.settings.goal : f.count,
    mode: daily ? 'type' : f.mode,
    pad: {},
    next: () => {
      const k = pickFact(list, last);
      last = k;
      return Object.assign({ key: k }, factQ(k));
    },
    onEnd: r =>
      endCard(
        daily ? 'Daily facts done!' : 'Session done!',
        r,
        `<div class="muted" style="margin-top:6px">Today: ${day().facts} facts</div>`,
        'flashagain'
      ),
  });
};
ACTS.flashagain = () => {
  clearTimers();
  render();
};
