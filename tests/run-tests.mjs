// Testare automată a misiunilor predefinite DRONA (fără randare, în browser headless).
// Rulare: npm install && npx playwright install chromium && npm test
// Opțional: NOISE=1,2,3 npm test   (semințe pentru zgomotul radarului)
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const noises = (process.env.NOISE || '12345').split(',').map(Number);
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
await page.waitForFunction(() => document.getElementById('gatePw'));
await page.fill('#gatePw', process.env.DRONA_PW || 'simona');
await page.press('#gatePw', 'Enter');
await page.waitForFunction(() => window.DRONA && !document.body.classList.contains('locked'), null, { timeout: 30000 });

const all = [];
let fail = 0;
for (const n of noises) {
  const rows = await page.evaluate(n => window.DRONA.runAll(300, n), n);
  for (const r of rows) {
    const tol = r.wantD < 0.8 ? 0.25 : 0.3;   // girofar: 0,5 m cu semne de viață (mișcare / respirație), altfel 1,0 m
    const ok = r.ok && !r.wrong && r.ruleOk && Math.abs(r.finalDist - r.wantD) <= tol;
    if (!ok) fail++;
    all.push({ noise: n, ...r, pass: ok });
    console.log(`${ok ? 'REUȘIT' : 'EȘUAT '}  zgomot=${n}  ${r.name.padEnd(30)} ${r.alive ? 'semne de viață → 0,5 m' : 'fără semne de viață → 1,0 m'}${r.breath && r.breath.det ? ' (respiră ' + r.breath.rate + '/min)' : ''}  poziționare ${r.tArrive?.toFixed(1) ?? '–'} s  dist ${r.finalDist?.toFixed(2) ?? '–'} m`);
  }
}
writeFileSync(path.join(root, 'tests', 'rezultate.json'), JSON.stringify(all, null, 1));
await browser.close();
if (errors.length) { console.error('Erori în pagină:', errors); process.exit(1); }
console.log(`\n${all.length - fail}/${all.length} teste reușite`);
process.exit(fail ? 1 : 0);
