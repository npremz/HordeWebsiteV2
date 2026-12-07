// Audit of the Claude Code Loma test (static site served locally). GET only, no form submitted.
const { chromium } = require('playwright-core'); const fs = require('fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.env.BASE || 'http://127.0.0.1:8766/';
const OUT = 'd1/loma-claude/'; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const res = {};
  for (const [d, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
    const c = await b.newContext({ viewport: vp, isMobile: d === 'mob', hasTouch: d === 'mob', locale: 'fr-BE' });
    await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
    const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    let bytes = 0; p.on('response', async r => { try { bytes += (await r.body()).length; } catch {} });
    for (const pg of ['index.html', 'carte.html', 'soirees.html', 'galerie.html', 'credits.html']) {
      bytes = 0;
      await p.goto(BASE + pg, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
      if (pg === 'index.html') await p.screenshot({ path: OUT + `${d}-fold.png` });
      for (let y = 0; y < 20000; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(40); }
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
      if (pg === 'index.html') await p.screenshot({ path: OUT + `${d}-full.png`, fullPage: true });
      await p.addScriptTag({ content: AXE });
      const ax = await p.evaluate(async () => { const r = await axe.run(document, { resultTypes: ['violations'] }); return r.violations.map(v => `${v.id}:${v.nodes.length}`); });
      const info = await p.evaluate(() => ({
        lang: document.documentElement.lang, title: document.title,
        h1: [...document.querySelectorAll('h1')].map(h => h.innerText.replace(/\s+/g, ' ').slice(0, 80)),
        h2: [...document.querySelectorAll('h2')].map(h => h.innerText.replace(/\s+/g, ' ').slice(0, 50)),
        h1font: document.querySelector('h1') ? getComputedStyle(document.querySelector('h1')).fontFamily.slice(0, 40) : '',
        bg: getComputedStyle(document.body).backgroundColor,
        imgs: document.querySelectorAll('img').length, noAlt: [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length,
        words: document.body.innerText.split(/\s+/).length, hs: document.documentElement.scrollWidth > innerWidth,
        ld: document.querySelectorAll('script[type="application/ld+json"]').length, og: !!document.querySelector('meta[property="og:image"]'),
        small: [...document.querySelectorAll('body *')].filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12).length,
        flags: (document.body.innerText.match(/à compléter|exemple|fictif|version de travail|à vérifier/gi) || []).slice(0, 8) }));
      res[`${d} ${pg}`] = { ...info, axe: ax, kb: Math.round(bytes / 1024), errs: errs.splice(0) };
      if (d === 'desk' && pg !== 'index.html') await p.screenshot({ path: OUT + `${d}-${pg.replace('.html', '')}.png` });
    }
    await c.close();
  }
  fs.writeFileSync(OUT + 'audit.json', JSON.stringify(res, null, 1));
  for (const [k, v] of Object.entries(res)) console.log(k, JSON.stringify(v));
  await b.close();
})();
