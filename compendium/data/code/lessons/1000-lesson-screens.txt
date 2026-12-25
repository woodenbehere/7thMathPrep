/* Lessons screens: unit list, a unit, and a lesson with Learn, Practice and Check */
V.lessons = () => {
  header('Lessons');
  const unitCard = u => {
    const p = u.lessons.filter(l => passed(l.id)).length;
    return `<div class="card tile" data-act="go" data-v="unit" data-id="${u.id}"><div class="ic">${u.ic}</div><div class="grow"><div class="t">${u.t}</div><div class="muted">${p} / ${u.lessons.length} lessons${p === u.lessons.length ? ' · ✅ Complete' : ''}</div><div style="margin-top:6px">${bar((p / u.lessons.length) * 100)}</div></div><div class="chev">›</div></div>`;
  };
  $('main').innerHTML = `
      <div class="card tile" data-act="go" data-v="review"><div class="ic">📝</div><div class="grow"><div class="t">Mixed Review</div><div class="muted">15 LEAP-style questions from passed lessons</div></div><div class="chev">›</div></div>
      <h3>6th Grade Review</h3>${UNITS.filter(u => u.grade === 6)
        .map(unitCard)
        .join('')}
      <h3>7th Grade</h3>${UNITS.filter(u => u.grade === 7)
        .map(unitCard)
        .join('')}
      <p class="muted center">Aligned to the Louisiana Student Standards for Mathematics.</p>${footer()}`;
};
V.unit = () => {
  const u = UNITS.find(x => x.id === route.id);
  header(`${u.ic} ${u.t}`);
  $('main').innerHTML =
    `<div class="muted" style="margin-bottom:8px">${u.grade}th grade · Pass each lesson's check (4 of 5) to unlock the next one.</div><div class="card">${u.lessons
      .map((l, i) => {
        const s = LS(l.id),
          op = unlocked(l.id),
          p = passed(l.id);
        return `<div class="lesson-row ${op ? '' : 'locked'}" ${op ? `data-act="go" data-v="lesson" data-id="${l.id}"` : 'data-act="locked"'}><div class="st ${p ? 'pass' : op ? '' : 'lock'}">${p ? '✓' : op ? i + 1 : '🔒'}</div><div class="grow"><div style="font-weight:800">${l.t}</div><div class="muted">${l.std}${s.best !== undefined ? ` · Best check: ${s.best}/5` : ''}${s.pr !== undefined ? ` · Practice: ${s.pr}/10` : ''}</div></div>${s.best === 5 ? '<span class="badge">🎯</span>' : ''}</div>`;
      })
      .join('')}</div>${footer()}`;
};
ACTS.locked = () => toast('🔒 Pass the lesson before this one first');
V.lesson = () => {
  const l = LESSONS[route.id],
    tab = route.tab || 'learn',
    s = LS(l.id),
    u = UNITS.find(x => x.id === l.unit);
  header(l.t);
  if (S.lastUnit !== l.unit) {
    S.lastUnit = l.unit; // for Up next on the home screen
    save();
  }
  const tabs = `<div class="tabs">${[
    ['learn', '📖 Learn'],
    ['practice', '✏️ Practice'],
    ['check', '✅ Check'],
  ]
    .map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-act="ltab" data-t="${k}">${n}</button>`)
    .join('')}</div>`;
  if (tab === 'learn')
    $('main').innerHTML =
      `${tabs}<div class="muted" style="margin-bottom:6px">${u.grade}th grade · ${u.t} · ${l.std}</div><div class="card learn">${l.learn}</div><button class="btn alt block" data-act="ltab" data-t="practice">Practice →</button>`;
  else if (tab === 'practice')
    $('main').innerHTML =
      `${tabs}<div class="card"><b>10 practice problems</b><p>New problems every time. Use 💡 Hint when stuck. If you miss one, you get a second try, then see the full solution.</p>${s.pr !== undefined ? `<p class="muted">Best: ${s.pr}/10 right on the first try</p>` : ''}</div><button class="btn alt block" data-act="lstart" data-m="practice">Start practice</button>`;
  else
    $('main').innerHTML =
      `${tabs}<div class="card"><b>5-question check</b><p>No hints, one try each. Get <b>4 or more right</b> to pass and unlock the next lesson.</p>${s.best !== undefined ? `<p class="muted">Best: ${s.best}/5 ${s.passed ? '✅ Passed' : ''}</p>` : ''}</div><button class="btn alt block" data-act="lstart" data-m="check">Start check</button>`;
};
ACTS.ltab = d => {
  route.tab = d.t;
  history.replaceState(route, '');
  render();
  window.scrollTo(0, 0);
};
ACTS.lstart = d => {
  const l = LESSONS[route.id],
    practice = d.m === 'practice';
  runProblems({
    total: practice ? 10 : 5,
    mode: d.m,
    make: () => l.gen(),
    onEnd: r => {
      const s = S.lessons[l.id] || (S.lessons[l.id] = {});
      if (practice) {
        s.pr = Math.max(s.pr || 0, r.right);
        save();
        checkAch();
        $('main').innerHTML =
          `<div class="card center"><div style="font-size:46px">${r.right >= 8 ? '🌟' : '✏️'}</div><h2>Practice complete</h2><div class="big-num">${r.right} / 10</div><div class="muted">right on the first try</div></div>
            <div class="row"><button class="btn ghost grow" data-act="lretry" data-m="practice">Practice again</button><button class="btn alt grow" data-act="ltab" data-t="check">Take the check →</button></div>`;
      } else {
        const ok = r.right >= 4;
        s.best = Math.max(s.best || 0, r.right);
        if (ok) s.passed = true;
        save();
        checkAch();
        const u = UNITS.find(x => x.id === l.unit),
          nx = u.lessons[l.idx + 1];
        $('main').innerHTML =
          `<div class="card center"><div style="font-size:46px">${ok ? '🎉' : '💪'}</div><h2>${ok ? 'Lesson passed!' : 'Not yet'}</h2><div class="big-num">${r.right} / 5</div><div class="muted">${ok ? (unitDone(u) ? 'Unit complete! 🧩' : nx ? 'Next lesson unlocked.' : 'That was the last lesson in this unit.') : 'Review the lesson and practice, then try again. You need 4 of 5.'}</div></div>
            <div class="row">${ok ? (nx ? `<button class="btn alt grow" data-act="go" data-v="lesson" data-id="${nx.id}">Next lesson →</button>` : `<button class="btn alt grow" data-act="go" data-v="unit" data-id="${u.id}">Back to unit</button>`) : `<button class="btn ghost grow" data-act="ltab" data-t="learn">Review lesson</button><button class="btn alt grow" data-act="lretry" data-m="check">Try again</button>`}</div>`;
        if (ok) confetti();
      }
    },
  });
};
ACTS.lretry = d => ACTS.lstart(d);
