// Capture 42DS catalogue pages (local Django runserver :8768), non-GET blocked, desktop 1440 + mobile 390.
const { chromium } = require('playwright-core'); const fs = require('fs');
const B = 'http://127.0.0.1:8768/__design_system__/';
const pages = ['foundations/', 'guide/', 'primitives/button/', 'primitives/table/', 'primitives/panel/', 'primitives/modal/', 'lists/', 'forms/', 'frames/', 'primitives/steps/', 'primitives/stat/', 'layout/'];
(async () => {
  fs.mkdirSync('d3/shots', { recursive: true });
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  for (const u of pages) {
    await p.goto(B + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
    const n = u.replace(/\//g, '_');
    await p.screenshot({ path: `d3/shots/${n}.png` });
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    console.log(u, h, await p.title());
  }
  console.log('errors', errs.slice(0, 5));
  await b.close();
})();
