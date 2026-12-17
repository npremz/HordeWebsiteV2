// Verify fixes on the local build: service tab focus after Enter/Space (normal + reduced motion), mobile menu "Fermer"/"Close" label, axe on home.
const { chromium } = require('playwright-core'); const fs = require('fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.argv[2] || 'http://127.0.0.1:4394';
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const st = p => p.evaluate(() => document.activeElement === document.body ? 'BODY' : (document.activeElement.className + ' "' + (document.activeElement.innerText || '').trim().slice(0, 30) + '"'));
  for (const rm of ['no-preference', 'reduce']) for (const key of ['Enter', 'Space']) {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: rm }); const p = await c.newPage();
    await p.goto(BASE + '/fr/', { waitUntil: 'networkidle' });
    const t = p.locator('button[aria-controls^="svc-tab-panel"]').nth(1); await t.scrollIntoViewIfNeeded(); await p.waitForTimeout(1500); await t.focus(); await p.waitForTimeout(300);
    await p.keyboard.press(key); await p.waitForTimeout(100); const a1 = await st(p);
    await p.waitForTimeout(900); const a2 = await st(p);
    const vis = await p.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return cs.visibility + ' ' + e.matches(':focus-visible'); });
    await p.keyboard.press('Tab'); const a3 = await st(p);
    const exp = await p.evaluate(() => [...document.querySelectorAll('button[aria-controls^="svc-tab-panel"]')].map(e => e.getAttribute('aria-expanded')).join(''));
    console.log(rm, key, exp, '| 100ms:', a1, '| 1s:', a2, vis, '| next Tab:', a3);
    if (rm === 'no-preference' && key === 'Enter') { await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(300); await p.screenshot({ path: 'c2/fix-tab-focus.png' }); }
    await c.close();
  }
  for (const lang of ['fr', 'en']) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p = await c.newPage();
    await p.goto(BASE + `/${lang}/`, { waitUntil: 'networkidle' });
    const btn = p.locator('[data-home-menu-toggle]'); await btn.click(); await p.waitForTimeout(800);
    console.log(lang, 'menu', await btn.getAttribute('aria-label'), '| visible:', await p.locator('.home-header__toggle-close').innerText());
    await p.screenshot({ path: `c2/fix-menu-${lang}.png`, clip: { x: 0, y: 0, width: 390, height: 140 } });
    await p.addScriptTag({ content: AXE });
    console.log(lang, 'axe mobile menu open', JSON.stringify(await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map(v => v.id + ':' + v.nodes.length))));
    await c.close();
  }
  await b.close();
})();
