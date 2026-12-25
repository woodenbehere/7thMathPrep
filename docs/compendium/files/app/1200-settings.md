---
title: Settings
summary: The name, the daily goal, the lesson lock, backup export and import, installing, and reset.
shots: 390-light-10-settings
---
The chapter [[settings-backup-offline|Settings, backups and working offline]] puts these together.

@@ ^
**`V.more`**: cards for the student's name, the daily goal (10, 20, 30 or 50 facts, or half as many lesson problems), the lesson lock, backup (with the day of the last backup, Export and Import, and a hidden file picker), how to install on iPhone and Android, an About paragraph, and **Reset all progress** in red.

@@ "ACTS.setname2 = () => {"
**Save name**: unlike the home screen's card, this saves even an empty name, which brings the welcome card back.

@@ "ACTS.goal = d => {"
**Daily goal**: saved, and used from the next answer on (the streak and the home screen's bar both read it).

@@ "ACTS.lock = () => {"
**Lock lessons in order**: on by default. Off, every lesson in every unit can be opened (a teacher can send a student straight to a lesson).

@@ "ACTS.export = () => {"
**Export**: the whole record as a readable JSON file named `7thMathPrep-backup-2026-12-24.json`, downloaded through a temporary link that's released 10 seconds later. The day is saved as `lastBackup`, a toast confirms it, and the screen is drawn again (which removes the home screen's reminder, if that's where it was tapped).

@@ daysSince
**`daysSince(k)`**: whole days from a day key to today, counted between noons so a daylight-saving change can't make it come out as 20.96.

**`backupDue()`**: whether the home screen shows the backup reminder. Only once there's real progress (100 facts and lesson problems in all), when there's never been a backup or the last one was 3 weeks ago or more, and not while snoozed.

**`backupCard()`**: the reminder: "💾 Back up your progress", how long since the last backup (or that there hasn't been one), why it matters, and **Back up now** and **Later**.

@@ "ACTS.backuplater = () => {"
**Later** snoozes the reminder for a week.

@@ "ACTS.import = () => {"
**Import**: opens the file picker; the file must read as JSON and have `totals` and `facts` (a quick check that it's one of this app's backups). After **"Replace current progress with this backup?"** it replaces the saved record and reloads, and loading fills in anything the backup lacks. A file that isn't a backup gets "That file is not a 7thMathPrep backup". The picker is cleared as soon as a file is taken, so choosing the same file again still counts. Just before the reload, `noSave` is set, so the old progress can't be saved back over the backup as the page goes away.

@@ "ACTS.reset = () => {"
**Reset**: after "Erase ALL progress? This cannot be undone.", sets `noSave`, removes the record and reloads with a fresh one.
