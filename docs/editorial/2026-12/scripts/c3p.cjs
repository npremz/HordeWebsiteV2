// Preview checks for C2 (FR + EN, desktop + mobile): H1, raw markdown left in text, images, tables, internal links, quote; mobile captures of the first table and the quote.
const { chromium } = require('playwright-core'); const fs = require('fs');
const BASE = 'http://127.0.0.1:4393';
(async () => {
  fs.mkdirSync('c3', { recursive: true });
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const [d, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
    const c = await b.newContext({ viewport: vp, isMobile: d === 'mob', hasTouch: d === 'mob' }); const p = await c.newPage();
    for (const u of ['/fr/blog/animation-web-ux-performance/', '/en/blog/web-animation-ux-performance/']) {
      await p.goto(BASE + u, { waitUntil: 'networkidle' });
      for (let y = 0; y < 30000; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(30); }
      const i = await p.evaluate(() => { const m = document.querySelector('main'); return {
        h1: document.querySelector('h1').innerText.slice(0, 90), title: document.title,
        hs: document.documentElement.scrollWidth > innerWidth,
        badImg: [...m.querySelectorAll('img')].filter(i => !i.complete || !i.naturalWidth).length, imgs: m.querySelectorAll('img').length,
        raw: /\*\*|\| --- \||^> /m.test(m.innerText), tables: m.querySelectorAll('table').length, ol: m.querySelectorAll('ol').length, quote: m.querySelectorAll('figure.article-quote').length,
        y2027: (m.innerText.match(/2027/g) || []).length,
        links: [...m.querySelectorAll('a[href^="/"]')].map(a => a.getAttribute('href')) }; });
      const st = []; for (const l of [...new Set(i.links)]) { const r = await p.request.get(BASE + l, { maxRedirects: 0 }); if (r.status() !== 200) st.push(l + ':' + r.status()); }
      delete i.links; console.log(d, u, JSON.stringify(i), 'bad', st);
      if (d === 'mob' && u.includes('/fr/')) { await p.locator('table').first().scrollIntoViewIfNeeded(); await p.screenshot({ path: 'c3/prev-table-mob.png' });
        await p.locator('figure.article-quote').first().scrollIntoViewIfNeeded(); await p.screenshot({ path: 'c3/prev-quote-mob.png' });
        }
    }
    await c.close();
  }
  await b.close();
})();
