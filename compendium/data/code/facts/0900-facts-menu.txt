/* The Facts menu and the 13×13 multiplication grid */
V.facts = () => {
  header('Math Facts');
  const strong = gridStrong();
  $('main').innerHTML = `
      <div class="card tile" data-act="go" data-v="flashSetup"><div class="ic">🃏</div><div class="grow"><div class="t">Flash Cards</div><div class="muted">+ − × ÷ facts 0–12. Missed facts come back more often.</div></div><div class="chev">›</div></div>
      <div class="card tile" data-act="go" data-v="tables"><div class="ic">✖️</div><div class="grow"><div class="t">Times Table Mastery</div><div class="muted">Learn → Practice → Master, one table at a time</div></div><div class="chev">›</div></div>
      <div class="card tile" data-act="go" data-v="speed"><div class="ic">⚡</div><div class="grow"><div class="t">Speed Round</div><div class="muted">60 seconds of multiplication · Best: ${S.speedBest}</div></div><div class="chev">›</div></div>
      <h3>Bonus drills</h3>
      ${Object.entries(DRILLS)
        .map(
          ([k, d]) =>
            `<div class="card tile" data-act="go" data-v="drill" data-k="${k}"><div class="ic">${d.ic}</div><div class="grow"><div class="t">${d.t}</div><div class="muted">${d.d}${S.drills[k] !== undefined ? ' · Best: ' + S.drills[k] + '/20' : ''}</div></div><div class="chev">›</div></div>`
        )
        .join('')}
      <h3>Multiplication grid</h3>
      <div class="card">${gridHTML()}<div class="muted" style="margin-top:8px">${strong} of 169 facts strong</div></div>
      ${footer()}`;
};
function gridHTML() {
  let h = '<div class="mgrid"><div class="h">×</div>';
  for (let b = 0; b <= 12; b++) h += `<div class="h">${b}</div>`;
  for (let a = 0; a <= 12; a++) {
    h += `<div class="h">${a}</div>`;
    for (let b = 0; b <= 12; b++) h += `<div class="b${box(`mul:${a}:${b}`)}" title="${a}×${b}">${a * b}</div>`;
  }
  return (
    h +
    `</div><div class="legend"><span style="--c:var(--b0)">New</span><span style="--c:#f7a8a8">Needs work</span><span style="--c:#ffcf8a">Learning</span><span style="--c:#fde68a">Getting there</span><span style="--c:#a7e3bd">Strong</span><span style="--c:#2fa36b">Mastered</span></div>`
  );
}
