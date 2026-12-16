// Mobile contact sheet of a page (390x844 viewport screens), to spot mobile bugs. GET only.
const { chromium } = require('playwright-core'); const fs = require('fs');
const URL = process.argv[2]; const OUT = process.argv[3];
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, locale: 'fr-BE' });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage(); await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const H = await p.evaluate(() => document.documentElement.scrollHeight); const shots = [];
  for (let y = 0; y < H; y += 800) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(500); shots.push((await p.screenshot()).toString('base64')); }
  const ov = await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1) && getComputedStyle(e).position !== 'fixed'; }).slice(0, 12).map(e => `${e.tagName}.${(e.className + '').slice(0, 30)} ${Math.round(e.getBoundingClientRect().left)}..${Math.round(e.getBoundingClientRect().right)} "${(e.innerText || '').slice(0, 30).replace(/\s+/g, ' ')}"`));
  console.log('H', H, 'screens', shots.length, '\nOVERFLOW', ov.join('\n'));
  const html = `<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:10px;padding:10px;width:${(390 + 10) * 6 + 10}px">${shots.map((s, i) => `<div style="position:relative"><img src="data:image/png;base64,${s}" width=390><b style="position:absolute;top:0;left:0;background:#ff0;font:20px sans-serif">${i}</b></div>`).join('')}</body>`;
  const q = await b.newPage({ viewport: { width: (390 + 10) * 6 + 10, height: 900 } }); await q.setContent(html); await q.waitForTimeout(500);
  await q.screenshot({ path: OUT, fullPage: true }); await b.close();
})();
