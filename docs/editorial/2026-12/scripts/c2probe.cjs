// C2 probes: Bolt accordion by keyboard (2nd card), Horde home service tabs focus after Enter.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  async function open(url) { const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort()); const p = await c.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); return [c, p]; }
  const st = p => p.evaluate(() => ({ active: document.activeElement === document.body ? 'BODY' : (document.activeElement.getAttribute('aria-label') || document.activeElement.innerText || '').replace(/\s+/g, ' ').slice(0, 40), exp: [...document.querySelectorAll('[aria-expanded]')].slice(0, 8).map(e => e.getAttribute('aria-expanded')).join(','), sel: [...document.querySelectorAll('[aria-selected]')].map(e => e.getAttribute('aria-selected')).join(',') }));
  let [c, p] = await open('https://loma-cocktail-bar-we-wppp.bolt.host/');
  const btn = p.locator('button', { hasText: 'BRUSSELS NIGHT' }).first(); await btn.focus();
  console.log('bolt before', JSON.stringify(await st(p)));
  await p.keyboard.press('Enter'); await p.waitForTimeout(600); console.log('bolt after Enter', JSON.stringify(await st(p)));
  await p.keyboard.press('Space'); await p.waitForTimeout(600); console.log('bolt after Space', JSON.stringify(await st(p)));
  await btn.click(); await p.waitForTimeout(600); console.log('bolt after click', JSON.stringify(await st(p)));
  await c.close();
  for (const key of ['Enter', 'Space']) {
    [c, p] = await open('https://hordeagence.com/fr/');
    const t = p.locator('button[aria-controls^="svc-tab-panel"]').nth(1); await t.focus(); await p.waitForTimeout(300);
    console.log('horde before', JSON.stringify(await st(p)));
    await p.keyboard.press(key); await p.waitForTimeout(800); console.log('horde after', key, JSON.stringify(await st(p)));
    await p.keyboard.press('Tab'); await p.waitForTimeout(300); console.log('horde next Tab', JSON.stringify(await st(p)));
    await c.close();
  }
  await b.close();
})();
