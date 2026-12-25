#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, and walks through 7thMathPrep the way it's used: daily
   facts, flash setup, a times table, a lesson, the progress and settings screens, and a well-used copy seeded with
   made-up sample progress. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.css': 'text/css',
};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

/* made-up sample progress for the "well-used" screenshots: a student about three weeks in */
function SAMPLE() {
  const day = n => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return (
      d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
    );
  };
  const days = {},
    facts = {},
    tables = {},
    lessons = {};
  for (let n = 0; n < 21; n++)
    if (n % 6 !== 5) days[day(n)] = { facts: 20 + ((n * 7) % 25), right: 18 + ((n * 5) % 20), problems: (n * 3) % 15 };
  for (let a = 0; a <= 12; a++)
    for (let b = 0; b <= 12; b++) facts[`mul:${a}:${b}`] = { b: a <= 6 || b <= 6 ? 5 : ((a * b) % 4) + 1, n: 6, r: 5 };
  for (let t = 0; t <= 12; t++) tables[t] = { l: t <= 11, p: t <= 10, m: t <= 6 || t === 10 || t === 11 };
  [
    'g6n1',
    'g6n2',
    'g6n3',
    'g6n4',
    'g6n5',
    'g6r1',
    'g6r2',
    'g6r3',
    'g6r4',
    'g6e1',
    'g6e2',
    'g6e3',
    'g6e4',
    'g6g1',
    'g6g2',
    'g7n1',
    'g7n2',
    'g7n3',
    'g7c1',
    'g7c2',
  ].forEach((id, i) => (lessons[id] = { passed: true, best: i % 3 ? 4 : 5, pr: 7 + (i % 4) }));
  lessons.g7c3 = { pr: 6, best: 3 };
  return {
    name: 'Avery',
    created: day(21),
    streak: { count: 4, best: 9, last: day(0) },
    days,
    facts,
    tables,
    lessons,
    drills: { squares: 19, fdp: 16, signs: 18 },
    speedBest: 27,
    reviews: [
      { date: day(9), right: 10, n: 15, pct: 67 },
      { date: day(4), right: 12, n: 15, pct: 80 },
      { date: day(1), right: 14, n: 15, pct: 93 },
    ],
    ach: {
      first: day(21),
      f100: day(19),
      s3: day(17),
      s7: day(13),
      t1: day(18),
      l1: day(18),
      perfect: day(16),
      unit: day(12),
      rev90: day(1),
    },
    settings: { lock: true, goal: 20, flash: { ops: ['mul', 'div'], nums: [6, 7, 8, 9, 12], mode: 'type', count: 20 } },
    totals: { facts: 1240, factsRight: 1093, problems: 386, problemsRight: 301 },
  };
}

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({
      viewport: { width, height: 900 },
      colorScheme: scheme,
      deviceScaleFactor: 1,
    });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async (name, full) => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`), fullPage: !!full });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    await step('name', async () => {
      await pg.fill('#nm', 'Avery');
      await tap('[data-act=setname]');
      await pg.waitForTimeout(150);
      if (!(await pg.evaluate(() => S.name === 'Avery'))) throw new Error('name not saved');
    });
    await shot('1-home', true);
    await step('footer shows the version', async () => {
      const t = await pg.textContent('footer.pwa');
      if (!t.includes('v' + version())) throw new Error(`footer says "${t}", expected v${version()}`);
    });

    /* ---- 7thMathPrep walk-through ---- */
    const answer = () =>
      pg.evaluate(() => {
        // the correct answer to the fact on screen
        const m = $('#fq').textContent.match(/^(\d+) ([+−×÷]) (\d+)$/),
          a = +m[1],
          b = +m[3];
        return String(m[2] === '+' ? a + b : m[2] === '−' ? a - b : m[2] === '×' ? a * b : a / b);
      });
    const typeIt = async t => {
      for (const k of t) await pg.keyboard.press(k);
      await pg.keyboard.press('Enter');
    };
    await step('daily facts: 20 right reaches the goal', async () => {
      await tap('[data-act=daily]');
      await pg.waitForTimeout(150);
      for (let i = 0; i < 20; i++) {
        if (i === 0) await shot('2-flash-card');
        await typeIt(await answer());
        await pg.waitForTimeout(450);
      }
      await pg.waitForTimeout(500);
      const st = await pg.evaluate(() => ({ f: day().facts, s: S.streak.count }));
      if (st.f !== 20 || st.s !== 1) throw new Error(`facts ${st.f}, streak ${st.s}`);
      await pg.waitForTimeout(2500); // let the streak toast and confetti finish
      await shot('3-flash-end');
    });
    await step('flash card setup', async () => {
      await pg.evaluate(() => go('flashSetup'));
      await pg.waitForTimeout(150);
      await tap('[data-g=ops][data-v=div]');
      if (!(await pg.evaluate(() => S.settings.flash.ops.includes('div')))) throw new Error('÷ not switched on');
      await shot('4-flash-setup', true);
    });
    await step('times table 7: learn and practise', async () => {
      await pg.evaluate(() => go('tables'));
      await pg.waitForTimeout(100);
      await shot('5-tables', true);
      await tap('[data-v=table][data-n="7"]');
      await pg.waitForTimeout(100);
      await shot('6-table-learn', true);
      await tap('[data-act=tlearned]');
      await tap('[data-act=tstart]');
      await pg.waitForTimeout(100);
      for (let i = 0; i < 13; i++) {
        await typeIt(await answer());
        await pg.waitForTimeout(450);
      }
      await pg.waitForTimeout(400);
      if (!(await pg.evaluate(() => tableState(7).p))) throw new Error('practice not passed');
    });
    await step('a lesson: learn, then a practice problem with a hint', async () => {
      await pg.waitForTimeout(2500);
      await pg.evaluate(() => go('lesson', { id: 'g7n3' }));
      await pg.waitForTimeout(100);
      await shot('7-lesson-learn', true);
      await tap('[data-act=ltab][data-t=practice]');
      await tap('[data-act=lstart]');
      await pg.waitForTimeout(100);
      await tap('[data-act=phint]');
      await shot('8-lesson-problem', true);
      if (!(await pg.evaluate(() => PS && PS.i === 0))) throw new Error('problem runner did not start');
    });
    await step('progress and settings', async () => {
      await tap('nav [data-v=progress]');
      await pg.waitForTimeout(150);
      await shot('9-progress', true);
      await tap('nav [data-v=more]');
      await pg.waitForTimeout(150);
      await shot('10-settings', true);
    });
    await step('a well-used copy (made-up sample progress)', async () => {
      await pg.evaluate(sample => {
        noSave = true; // as Import does, so the reload doesn't save the old progress over the sample
        localStorage.setItem('7thMathPrep.v1', JSON.stringify(sample));
      }, SAMPLE());
      await pg.reload();
      await pg.waitForTimeout(300);
      await shot('11-sample-home', true);
      await tap('nav [data-v=progress]');
      await pg.waitForTimeout(150);
      await shot('12-sample-progress', true);
      await tap('nav [data-v=lessons]');
      await pg.waitForTimeout(150);
      await shot('13-sample-lessons', true);
      await pg.evaluate(() => go('unit', { id: 'g7c' }));
      await pg.waitForTimeout(150);
      await shot('14-sample-unit', true);
      await pg.evaluate(() => go('tables'));
      await pg.waitForTimeout(150);
      await shot('15-sample-tables', true);
      await pg.evaluate(() => go('review'));
      await pg.waitForTimeout(150);
      await shot('16-sample-review', true);
      if (!(await pg.evaluate(() => mastered() === 9))) throw new Error('sample data not loaded');
    });
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
