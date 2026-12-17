// Identify the unnamed focus stops at the end of Bolt's keyboard path.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://loma-cocktail-bar-we-wppp.bolt.host/', { waitUntil: 'networkidle' });
  for (let i = 0; i < 22; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(60);
    const s = await p.evaluate(() => { const e = document.activeElement; if (e.tagName !== 'DIV') return null; const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      return { html: e.outerHTML.slice(0, 160), overflow: cs.overflowY + '/' + cs.overflowX, scroll: e.scrollHeight + '>' + e.clientHeight, inShadow: e.getRootNode() !== document, box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], parent: e.parentElement && e.parentElement.outerHTML.slice(0, 120) }; });
    if (s) console.log(i, JSON.stringify(s)); }
  await b.close();
})();
