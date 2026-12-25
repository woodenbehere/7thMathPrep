#!/usr/bin/env node
/* Bumps the app's version. sw.js holds it (VERSION = "7thmathprep-vN"), which is also the name of the
   offline cache, so bumping it makes installed copies update. Then rebuilds index.html.
   Usage:  node tools/version.mjs        next version
           node tools/version.mjs 42     a given version */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, version } from './build.mjs';
const now = +version(),
  next = process.argv[2] ? +process.argv[2] : now + 1;
if (!(next > now)) throw new Error(`new version ${next} must be above ${now}`);
const f = path.join(ROOT, 'sw.js');
fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/7thmathprep-v\d+/, '7thmathprep-v' + next));
console.log(`v${now} → v${next}`);
execFileSync(process.execPath, [path.join(ROOT, 'tools', 'build.mjs')], { stdio: 'inherit' });
