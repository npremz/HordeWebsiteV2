// C2 probes 2: mobile menu (390 px) by keyboard on each site; which element fails label-content-name-mismatch on hordeagence.com.
const { chromium } = require('playwright-core'); const fs = require('fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const SITES = { lovable: 'https://loma-brussels-cocktail-club.lovable.app/', bolt: 'https://loma-cocktail-bar-we-wppp.bolt.host/', v0: 'https://web-app-development-loma.vercel.app/', figma: 'https://casual-spot-32439448.figma.site/', horde: 'https://hordeagence.com/fr/' };
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const [k, url] of Object.entries(SITES)) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
    const p = await c.newPage(); await p.goto(url, { waitUntil: 'networkidle' });
    const hdr = await p.evaluate(() => { const h = document.querySelector('header') || document.querySelector('nav');
      const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && r.top < innerHeight; };
      const links = h ? [...h.querySelectorAll('a,button')].filter(vis).map(e => (e.getAttribute('aria-label') || e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 25) + (e.hasAttribute('aria-expanded') ? ' [exp=' + e.getAttribute('aria-expanded') + ']' : '')) : [];
      return links; });
    let menu = null;
    const btn = p.locator('header button[aria-expanded], nav button[aria-expanded], header button[aria-label*="menu" i], button[aria-label*="menu" i]').first();
    if (await btn.count() && await btn.isVisible()) {
      await btn.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
      menu = await p.evaluate(() => ({ exp: document.querySelector('button[aria-expanded]')?.getAttribute('aria-expanded'), active: (document.activeElement.innerText || document.activeElement.getAttribute('aria-label') || '').slice(0, 30) }));
      await p.keyboard.press('Tab'); await p.waitForTimeout(200);
      menu.tab1 = await p.evaluate(() => (document.activeElement.innerText || document.activeElement.getAttribute('aria-label') || '').trim().slice(0, 30));
      await p.keyboard.press('Escape'); await p.waitForTimeout(500);
      menu.afterEsc = await p.evaluate(() => document.querySelector('button[aria-expanded]')?.getAttribute('aria-expanded'));
    }
    console.log(k, JSON.stringify({ hdr, menu }));
    if (k === 'horde') { const dp = await b.newPage({ viewport: { width: 1440, height: 900 } }); await dp.goto(url, { waitUntil: 'networkidle' }); await dp.addScriptTag({ content: AXE });
      console.log(JSON.stringify(await dp.evaluate(async () => (await axe.run(document, { runOnly: ['label-content-name-mismatch'] })).violations.map(v => v.nodes.map(n => n.html.slice(0, 300)))))); await dp.close(); }
    await c.close();
  }
  await b.close();
})();
