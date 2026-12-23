// Preview checks for the prix-site-internet update (FR + EN, desktop + mobile): H1, title, raw markdown, tables, internal links status; mobile capture of the agencies table.
const { chromium } = require('playwright-core');
const fs = require('fs');
const EXE = fs.readFileSync(__dirname + '/chpath', 'utf8').trim();
const BASE = 'http://127.0.0.1:4396';
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  for (const [d, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
    const c = await b.newContext({ viewport: vp, deviceScaleFactor: d === 'mob' ? 2 : 1 });
    const p = await c.newPage();
    for (const u of ['/fr/blog/prix-site-internet/', '/en/blog/website-cost/']) {
      await p.goto(BASE + u, { waitUntil: 'networkidle' });
      const i = await p.evaluate(() => { const m = document.querySelector('main') || document.body; return {
        h1: document.querySelector('h1')?.innerText, title: document.title,
        raw: /\*\*|\| --- \||^> /m.test(m.innerText), tables: m.querySelectorAll('table').length,
        overflowX: document.documentElement.scrollWidth > innerWidth, todo: /COMPLÉTER|COMPLETE BY/.test(m.innerText),
        links: [...m.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href')) }; });
      const st = []; for (const l of [...new Set(i.links)]) { const r = await p.request.get(BASE + l, { maxRedirects: 0 }); if (r.status() !== 200) st.push(l + ':' + r.status()); }
      delete i.links; console.log(d, u, JSON.stringify(i), 'bad', st);
      if (d === 'mob' && u.includes('/fr/')) { const t = p.locator('table').nth(1); await t.scrollIntoViewIfNeeded(); await p.screenshot({ path: __dirname + '/prev-agences-mob.png' }); }
    }
    await c.close();
  }
  await b.close();
})();
