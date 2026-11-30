const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => { const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
 for (const u of ['https://web-app-development-loma.vercel.app/', 'https://casual-spot-32439448.figma.site/', 'https://loma-cocktail-bar-we-wppp.bolt.host/', 'https://loma-brussels-cocktail-club.lovable.app/']) {
  for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
  const c = await b.newContext({ viewport: vp }); const p = await c.newPage(); const s = [];
  await c.route('**/*', r => ['GET','HEAD','OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort());
  p.on('response', async r => { try { const buf = await r.body(); s.push([buf.length, r.headers()['content-type'] || '', r.url().slice(0, 90)]); } catch {} });
  await p.goto(u, { waitUntil: 'networkidle' }); for (let y = 0; y < 12000; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(80); } await p.waitForTimeout(1000);
  const tot = s.reduce((a, x) => a + x[0], 0), img = s.filter(x => /image/.test(x[1])).reduce((a, x) => a + x[0], 0);
  console.log(u, vp.width, 'total', (tot / 1e6).toFixed(1), 'MB images', (img / 1e6).toFixed(1), 'MB', s.sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => (x[0] / 1e3 | 0) + 'kB ' + x[1].split(';')[0] + ' ' + x[2].split('/').pop().slice(0, 40)).join(' | '));
  await c.close(); } }
 await b.close(); })();
