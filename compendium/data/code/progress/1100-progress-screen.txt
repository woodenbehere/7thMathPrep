/* The Progress screen: stats, last 7 days, units, grid and achievements */
V.progress = () => {
  header('Progress');
  const acc = S.totals.facts ? Math.round((S.totals.factsRight / S.totals.facts) * 100) : 0;
  const pacc = S.totals.problems ? Math.round((S.totals.problemsRight / S.totals.problems) * 100) : 0;
  const pn = allLessons().filter(l => passed(l.id)).length;
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const k = dstr(d);
    return { k, f: (S.days[k] || {}).facts || 0, lab: d.toLocaleDateString(undefined, { weekday: 'narrow' }) };
  });
  const mx = Math.max(S.settings.goal, ...last7.map(x => x.f));
  $('main').innerHTML = `
      <div class="stats">
        <div class="stat"><b>🔥 ${streakNow()}</b><span>Day streak (best ${S.streak.best})</span></div>
        <div class="stat"><b>${S.totals.facts.toLocaleString()}</b><span>Facts answered · ${acc}% right</span></div>
        <div class="stat"><b>${pn}/${allLessons().length}</b><span>Lessons passed</span></div>
        <div class="stat"><b>${mastered()}/13</b><span>Times tables mastered</span></div>
        <div class="stat"><b>${S.totals.problems}</b><span>Lesson problems · ${pacc}% right</span></div>
        <div class="stat"><b>⚡ ${S.speedBest}</b><span>Speed Round best</span></div>
      </div>
      <h3>Last 7 days (facts)</h3>
      <div class="card"><div style="display:flex;align-items:flex-end;gap:8px;height:110px">${last7.map(x => `<div style="flex:1;text-align:center"><div style="height:${Math.round((x.f / mx) * 80)}px;min-height:3px;background:${x.f >= S.settings.goal ? 'var(--green)' : 'var(--accent2)'};border-radius:6px 6px 2px 2px"></div><div class="muted" style="font-size:12px;margin-top:4px">${x.lab}</div><div style="font-size:11px;font-weight:800">${x.f}</div></div>`).join('')}</div><div class="muted" style="font-size:12px;margin-top:6px">Green = daily goal of ${S.settings.goal} met</div></div>
      <h3>Units</h3>
      <div class="card">${UNITS.map(u => {
        const p = u.lessons.filter(l => passed(l.id)).length;
        return `<div style="margin:8px 0"><div class="row"><span class="grow">${u.ic} ${u.grade}th · ${u.t}</span><b>${p}/${u.lessons.length}</b></div>${bar((p / u.lessons.length) * 100)}</div>`;
      }).join('')}</div>
      <h3>Multiplication grid</h3><div class="card">${gridHTML()}</div>
      <h3>Achievements (${Object.keys(S.ach).length}/${ACH.length})</h3>
      <div class="ach">${ACH.map(([id, ic, t, d]) => `<div class="${S.ach[id] ? '' : 'off'}"><i>${ic}</i><b>${t}</b>${d}${S.ach[id] ? `<div class="muted" style="font-size:11px">${S.ach[id]}</div>` : ''}</div>`).join('')}</div>
      ${footer()}`;
};
