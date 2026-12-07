// Claude pricing as seen from a Belgian connection (fr-BE), monthly + yearly toggles. GET only.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ locale: 'fr-BE', timezoneId: 'Europe/Brussels', viewport: { width: 1440, height: 1000 },
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Safari/537.36' });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage();
  for (const u of ['https://claude.com/pricing', 'https://claude.com/pricing/max', 'https://claude.com/product/claude-code']) {
    try { await p.goto(u, { waitUntil: 'networkidle', timeout: 60000 }); } catch (e) { console.log('ERR', u, e.message.slice(0, 80)); continue; }
    await p.waitForTimeout(1500);
    const t = await p.evaluate(() => document.body.innerText);
    fs.writeFileSync('d1/' + u.split('/').slice(3).join('_') + '.txt', t);
    console.log('==', u, p.url(), t.length);
    const lines = t.split('\n').filter(l => /€|\$|EUR|TVA|VAT|mois|month|an\b|year|Claude Code|Max|Pro\b|5x|20x|usage|limite|limit/i.test(l)).slice(0, 80);
    console.log(lines.join('\n'));
    await p.screenshot({ path: 'd1/' + u.split('/').slice(3).join('_') + '.png' });
  }
  await b.close();
})();
