---
title: Settings
summary: The name, the daily goal, the lesson lock, backup export and import, installing, and reset.
shots: 390-light-10-settings
---
The chapter [[settings-backup-offline|Settings, backups and working offline]] puts these together.

@@ ^
**`V.more`**: cards for the student's name, the daily fact goal (10, 20, 30 or 50), the lesson lock, backup (Export and Import, with a hidden file picker), how to install on iPhone and Android, an About paragraph, and **Reset all progress** in red.

@@ "ACTS.setname2 = () => {"
**Save name**: unlike the home screen's card, this saves even an empty name, which brings the welcome card back.

@@ "ACTS.goal = d => {"
**Daily goal**: saved, and used from the next session on (the streak and the home screen's bar both read it).

@@ "ACTS.lock = () => {"
**Lock lessons in order**: on by default. Off, every lesson in every unit can be opened (a teacher can send a student straight to a lesson).

@@ "ACTS.export = () => {"
**Export**: the whole record as a readable JSON file named `7thMathPrep-backup-2026-12-24.json`, downloaded through a temporary link.

@@ "ACTS.import = () => {"
**Import**: opens the file picker; the file must read as JSON and have `totals` and `facts` (a quick check that it's one of this app's backups). After **"Replace current progress with this backup?"** it replaces the saved record and reloads, and loading fills in anything the backup lacks. A file that isn't a backup gets "That file is not a 7thMathPrep backup". Choosing the same file twice in a row does nothing the second time, because the picker only reports a change; see [Optimizations & corrections](#/issues).

@@ "ACTS.reset = () => {"
**Reset**: after "Erase ALL progress? This cannot be undone.", removes the record and reloads with a fresh one.
