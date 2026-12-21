// Bolt Loma : descriptions des cocktails à opacity 0. Révélées au survol ? au focus clavier ? sur mobile (touch) ?
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const mob of [false, true]) {
    const c = await b.newContext(mob ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
    await c.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
    const p = await c.newPage(); await p.goto('https://loma-cocktail-bar-we-wppp.bolt.host/', { waitUntil: 'networkidle' });
    const loc = p.locator('text=Jenever, fleur de sureau').first(); await loc.scrollIntoViewIfNeeded(); await p.waitForTimeout(1200);
    const op = () => loc.evaluate((e) => { let a = e, o = 1; while (a && a !== document.body) { o *= parseFloat(getComputedStyle(a).opacity); a = a.parentElement; } return +o.toFixed(2); });
    const card = await loc.evaluate((e) => { let a = e; for (let i = 0; i < 6 && a; i++) { if (getComputedStyle(a).cursor === 'pointer' || a.tabIndex >= 0 || a.matches('a,button,[tabindex]')) return a.tagName + '.' + a.className.toString().slice(0, 60) + ' tab=' + a.tabIndex; a = a.parentElement; } return 'none'; });
    const r = { mobile: mob, rest: await op(), card };
    const box = await loc.boundingBox();
    if (mob) { await p.touchscreen.tap(box.x + 5, box.y + 5); await p.waitForTimeout(700); r.afterTap = await op(); }
    else { await p.mouse.move(box.x + 5, box.y + 5); await p.waitForTimeout(700); r.hover = await op(); await p.mouse.move(5, 5); await p.waitForTimeout(500); }
    // keyboard: tab through, see if any focus reveals it
    if (!mob) { let rev = false; for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); if ((await op()) > 0.5) { rev = true; break; } } r.keyboardReveals = rev; }
    const sec = await loc.evaluate((e) => { const s = e.closest('section') || e.parentElement.parentElement.parentElement; s.scrollIntoView({ block: 'center' }); return true; });
    await p.waitForTimeout(500);
    await p.screenshot({ path: `c3/loma/bolt-cards-${mob ? 'mobile' : 'desktop'}.png` });
    console.log(JSON.stringify(r));
    await c.close();
  }
  await b.close();
})();
