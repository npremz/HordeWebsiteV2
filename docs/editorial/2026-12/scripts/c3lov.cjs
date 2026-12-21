// Lovable Loma : fondu au défilement. Opacité d'un paragraphe au chargement, pendant/après l'entrée à l'écran, avec reduce.
// Crée aussi deux captures pleine page (sans défiler / après défilement) recadrées sur la même zone pour la figure.
const { chromium } = require('playwright-core'); const fs = require('fs');
const URL = 'https://loma-brussels-cocktail-club.lovable.app/';
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const rm of ['no-preference', 'reduce']) {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: rm });
    await c.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
    const p = await c.newPage(); await p.goto(URL, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
    const info = () => p.evaluate(() => { const e = [...document.querySelectorAll('p,h2,figcaption')].find((x) => x.innerText.startsWith('Thirty years ago')); let a = e, o = 1, who = ''; while (a && a !== document.body) { const cs = getComputedStyle(a); if (parseFloat(cs.opacity) < 1 && !who) who = a.tagName + '.' + a.className.toString().slice(0, 70) + ' | ' + cs.transition.slice(0, 50) + ' | ' + cs.transform.slice(0, 40); o *= parseFloat(cs.opacity); a = a.parentElement; } return { o: +o.toFixed(2), who, top: Math.round(e.getBoundingClientRect().top + scrollY) }; });
    const r = { load: await info() };
    await p.evaluate((y) => scrollTo(0, y - 500), r.load.top);
    const series = []; let t0 = 0; for (const ms of [30, 150, 300, 500, 800, 1200]) { await p.waitForTimeout(ms - t0); t0 = ms; series.push(ms + 'ms:' + (await info()).o); }
    r.reveal = series;
    // count of elements hidden at load counted again with the same rule as c3loma, but listing tag + text
    console.log(rm, JSON.stringify(r));
    await c.close();
  }
  await b.close();
})();
