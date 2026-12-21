// Bolt Loma : la révélation au défilement avec reduce ; re-masquage quand on remonte ; durée du fondu.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const rm of ['no-preference', 'reduce']) {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: rm });
    await c.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
    const p = await c.newPage(); await p.goto('https://loma-cocktail-bar-we-wppp.bolt.host/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
    const info = () => p.evaluate(() => { const e = [...document.querySelectorAll('p')].find((x) => x.innerText.startsWith('Jenever, fleur')); let a = e, o = 1, cls = ''; while (a && a !== document.body) { const cs = getComputedStyle(a); o *= parseFloat(cs.opacity); if (parseFloat(cs.opacity) < 1 && !cls) cls = a.tagName + '.' + a.className.toString().slice(0, 80) + ' tr=' + cs.transition.slice(0, 60); a = a.parentElement; } return { o: +o.toFixed(2), cls, y: Math.round(e.getBoundingClientRect().top) }; });
    const r = { load: await info() };
    await p.evaluate(() => { const e = [...document.querySelectorAll('p')].find((x) => x.innerText.startsWith('Jenever, fleur')); scrollTo(0, e.getBoundingClientRect().top + scrollY - 400); });
    const t = []; for (const ms of [50, 300, 700, 1500]) { await p.waitForTimeout(ms - (t.length ? [50, 300, 700, 1500][t.length - 1] : 0)); t.push(ms + ':' + (await info()).o); }
    r.reveal = t; r.inView = await info();
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1200); r.backTop = (await info()).o;
    console.log(rm, JSON.stringify(r));
    await c.close();
  }
  await b.close();
})();
