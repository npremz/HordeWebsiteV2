// Mobile interaction probes on the Antigravity Loma (tap menu, gallery, cocktail, soirée). GET only.
const { chromium } = require('playwright-core'); const fs = require('fs');
const B = 'http://127.0.0.1:8767/';
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'fr-BE' });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const shot = async n => p.screenshot({ path: `d2/int-${n}.png` });
  await p.goto(B + 'index.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
  await p.getByText(/^menu$/i).first().tap().catch(e => console.log('menu', e.message.slice(0, 60))); await p.waitForTimeout(700); await shot('menu');
  await p.goto(B + 'index.html', { waitUntil: 'networkidle' });
  const sec = p.locator('text=Mode sillage').first(); await sec.scrollIntoViewIfNeeded().catch(() => {}); await sec.tap().catch(e => console.log('sillage', e.message.slice(0, 60))); await p.waitForTimeout(700);
  await p.mouse.move(200, 500); await p.touchscreen.tap(200, 600); await p.waitForTimeout(700); await shot('sillage');
  await p.goto(B + 'carte.html', { waitUntil: 'networkidle' });
  await p.locator('text=Pornstar Martini').first().scrollIntoViewIfNeeded(); await p.locator('text=Pornstar Martini').first().tap(); await p.waitForTimeout(900); await shot('cocktail');
  const modal = await p.evaluate(() => { const d = [...document.querySelectorAll('dialog[open], [role=dialog], .modal, .drawer')].filter(e => e.getBoundingClientRect().height > 50)[0]; if (!d) return null; const r = d.getBoundingClientRect(); return { h: r.height, sh: d.scrollHeight, top: r.top, bottom: r.bottom, vh: innerHeight, bodyLock: getComputedStyle(document.body).overflow }; });
  console.log('cocktail modal', JSON.stringify(modal));
  await p.goto(B + 'soirees.html', { waitUntil: 'networkidle' });
  const s = p.locator('text=/Trio Velours|Velours/').first(); await s.scrollIntoViewIfNeeded(); await s.tap().catch(e => console.log('soiree', e.message.slice(0, 60))); await p.waitForTimeout(900); await shot('soiree');
  console.log('errs', errs.slice(0, 8));
  await b.close();
})();
