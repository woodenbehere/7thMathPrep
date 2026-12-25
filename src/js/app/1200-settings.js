/* Settings: name, daily goal, lesson lock, backup export/import, reset */
V.more = () => {
  header('Settings');
  $('main').innerHTML = `
      <div class="card"><b>Student name</b><div class="row" style="margin-top:8px"><input class="txt" id="nm" value="${esc(S.name)}" maxlength="24" placeholder="First name"><button class="btn" data-act="setname2">Save</button></div></div>
      <div class="card"><b>Daily goal</b><div class="chips" style="margin-top:8px">${[10, 20, 30, 50].map(n => `<button class="chip ${S.settings.goal === n ? 'on' : ''}" data-act="goal" data-n="${n}">${n}</button>`).join('')}</div><div class="muted" style="margin-top:6px">Math facts a day, or half as many lesson problems. Meet it each day to keep the streak going.</div></div>
      <div class="card switch"><div><b>Lock lessons in order</b><div class="muted">Pass each check to unlock the next lesson</div></div><button class="chip ${S.settings.lock ? 'on' : ''}" data-act="lock">${S.settings.lock ? 'On' : 'Off'}</button></div>
      <div class="card"><b>Backup</b><p class="muted">Progress is saved on this device only. Export a backup file now and then, to keep it safe or move it to another device.${S.lastBackup ? ` Last backup: ${S.lastBackup}.` : ' No backup yet.'}</p><div class="row"><button class="btn ghost grow" data-act="export">⬇️ Export</button><button class="btn ghost grow" data-act="import">⬆️ Import</button></div><input type="file" id="impf" accept=".json,application/json" hidden></div>
      <div class="card"><b>Install the app</b><p class="muted">iPhone/iPad: tap Share → <b>Add to Home Screen</b>. Android: tap ⋮ → <b>Install app</b>. Works offline once installed.</p></div>
      <div class="card"><b>About</b><p class="muted">7thMathPrep covers 6th grade review and 7th grade math aligned to the Louisiana Student Standards for Mathematics: rational numbers, proportional relationships, percents, expressions & equations, geometry, and probability & statistics — plus daily math-fact fluency.</p></div>
      <button class="btn ghost block" style="color:var(--red)" data-act="reset">Reset all progress</button>
      ${footer()}`;
};
ACTS.setname2 = () => {
  S.name = $('#nm').value.trim();
  save();
  toast('Saved');
};
ACTS.goal = d => {
  S.settings.goal = +d.n;
  save();
  render();
};
ACTS.lock = () => {
  S.settings.lock = !S.settings.lock;
  save();
  render();
};
ACTS.export = () => {
  const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = `7thMathPrep-backup-${dstr()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000); // release the file once the download has started
  S.lastBackup = dstr();
  save();
  toast('⬇️ Backup saved to your downloads');
  render();
};
/* the backup reminder on the home screen: once there's real progress, if there's been no backup for 3 weeks */
const daysSince = k => Math.round((new Date(dstr() + 'T12:00:00') - new Date(k + 'T12:00:00')) / 864e5);
const backupDue = () =>
  S.totals.facts + S.totals.problems >= 100 &&
  (!S.lastBackup || daysSince(S.lastBackup) >= 21) &&
  !(S.backupSnooze && S.backupSnooze > dstr());
const backupCard = () =>
  `<div class="card"><b>💾 Back up your progress</b><p class="muted">${S.lastBackup ? `Your last backup was ${daysSince(S.lastBackup)} days ago.` : "You haven't made a backup yet."} Progress is kept only on this device, so a backup file keeps it safe.</p><div class="row"><button class="btn teal grow" data-act="export">⬇️ Back up now</button><button class="btn ghost grow" data-act="backuplater">Later</button></div></div>`;
ACTS.backuplater = () => {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  S.backupSnooze = dstr(d); // ask again in a week
  save();
  render();
};
ACTS.import = () => {
  const f = $('#impf');
  f.onchange = () => {
    const file = f.files[0];
    f.value = ''; // so choosing the same file again still counts as a choice
    if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const o = JSON.parse(rd.result);
        if (!o.totals || !o.facts) throw 0;
        if (confirm('Replace current progress with this backup?')) {
          noSave = true;
          localStorage.setItem(KEY, JSON.stringify(o));
          location.reload();
        }
      } catch (e) {
        toast('That file is not a 7thMathPrep backup');
      }
    };
    rd.readAsText(file);
  };
  f.click();
};
ACTS.reset = () => {
  if (confirm('Erase ALL progress? This cannot be undone.')) {
    noSave = true;
    localStorage.removeItem(KEY);
    location.reload();
  }
};
