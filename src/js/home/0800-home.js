/* The home screen: greeting, daily facts goal, up next, and shortcuts */
V.home = () => {
  header('<b>7th</b>MathPrep');
  const d = day(),
    g = S.settings.goal,
    gp = goalProblems(),
    nl = nextLesson(),
    tm = mastered();
  const passedN = allLessons().filter(l => passed(l.id)).length,
    total = allLessons().length;
  $('main').innerHTML = `
      ${backupDue() ? backupCard() : ''}
      ${S.name ? '' : `<div class="card"><b>Welcome! What's your name?</b><div class="row" style="margin-top:10px"><input class="txt" id="nm" placeholder="First name" maxlength="24"><button class="btn" data-act="setname">Save</button></div></div>`}
      <div class="card hero">
        <div class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        <h2 style="margin:4px 0 10px">Hi${S.name ? ' ' + esc(S.name) : ''}! 👋</h2>
        <div class="row"><div class="grow"><b>Today's goal:</b> ${Math.min(d.facts, g)} / ${g} facts <span class="muted">or ${Math.min(d.problems, gp)} / ${gp} lesson problems</span></div><span>🔥 ${streakNow()} day${streakNow() === 1 ? '' : 's'}</span></div>
        <div style="margin-top:8px">${bar(goalPct(d), 'orange')}</div>
        <button class="btn alt block" style="margin-top:14px" data-act="daily">${goalMet(d) ? '⚡ Keep practicing facts' : "⚡ Start today's facts"}</button>
      </div>
      <h3>Up next</h3>
      ${
        nl
          ? `<div class="card tile" data-act="go" data-v="lesson" data-id="${nl.id}"><div class="ic">${UNITS.find(u => u.id === nl.unit).ic}</div><div class="grow"><div class="t">${nl.t}</div><div class="muted">${UNITS.find(u => u.id === nl.unit).grade}th grade · ${UNITS.find(u => u.id === nl.unit).t}</div></div><div class="chev">›</div></div>`
          : `<div class="card center">🎓 Every lesson passed! Try a Mixed Review.</div>`
      }
      <div class="card tile" data-act="go" data-v="tables"><div class="ic">✖️</div><div class="grow"><div class="t">Times Table Mastery</div><div class="muted">${tm} of 13 tables mastered</div><div style="margin-top:6px">${bar((tm / 13) * 100)}</div></div><div class="chev">›</div></div>
      <div class="card tile" data-act="go" data-v="lessons"><div class="ic">📚</div><div class="grow"><div class="t">Lessons</div><div class="muted">${passedN} of ${total} passed</div><div style="margin-top:6px">${bar((passedN / total) * 100)}</div></div><div class="chev">›</div></div>
      <div class="card tile" data-act="go" data-v="review"><div class="ic">📝</div><div class="grow"><div class="t">Mixed Review</div><div class="muted">LEAP-style practice from lessons you've passed</div></div><div class="chev">›</div></div>
      ${footer()}`;
};
ACTS.setname = () => {
  const v = $('#nm').value.trim();
  if (v) {
    S.name = v;
    save();
    render();
  }
};
ACTS.daily = () => {
  go('flash', { preset: 'daily' });
};
