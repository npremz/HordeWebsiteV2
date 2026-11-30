// A6 interactions: open the booking form, empty submit (non-GET aborted), admin login screens.
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = __dirname + '/a6'; const S = { bolt: 'https://loma-cocktail-bar-we-wppp.bolt.host', v0: 'https://web-app-development-loma.vercel.app', figma: 'https://casual-spot-32439448.figma.site' };
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const [name, BASE] of Object.entries(S)) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, locale: 'fr-BE' });
    const posts = []; await c.route('**/*', r => ['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.continue() : (posts.push(r.request().method()), r.abort()));
    const p = await c.newPage(); await p.goto(BASE + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
    const btn = p.locator('a,button').filter({ hasText: /r[ée]serv/i });
    const nb = await btn.count(); let opened = false;
    for (let i = nb - 1; i >= 0 && !opened; i--) { const e = btn.nth(i); if (await e.isVisible().catch(() => false)) { await e.click().catch(() => {}); await p.waitForTimeout(1500); opened = await p.locator('input[type=date], input[name=date], input[name*=date]').first().isVisible().catch(() => false); } }
    const form = p.locator('form:has(input[name=date]), form:has(input[type=date])').first();
    const out = { buttons: nb, opened };
    if (opened) {
      await form.scrollIntoViewIfNeeded();
      out.fields = await form.evaluate(f => [...f.querySelectorAll('input,select,textarea')].filter(i => i.type !== 'hidden').map(i => `${i.name || i.id}:${i.type}:req=${i.required}:lbl=${!!(i.labels?.length || i.getAttribute('aria-label'))}:min=${i.min || ''}`));
      out.textNearForm = await form.evaluate(f => f.closest('section,dialog,[role=dialog],div')?.innerText.replace(/\s+/g, ' ').slice(0, 400));
      await p.screenshot({ path: `${OUT}/${name}-resa.png` });
      const sub = form.locator('button[type=submit], button:not([type])').last();
      await sub.click().catch(() => {}); await p.waitForTimeout(1200);
      out.afterEmpty = await p.evaluate(() => ({ focused: document.activeElement?.name || document.activeElement?.id || document.activeElement?.tagName, invalid: [...document.querySelectorAll(':invalid,[aria-invalid=true]')].map(e => e.name || e.id).filter(Boolean).slice(0, 8), alerts: [...document.querySelectorAll('[role=alert],[aria-live]')].map(e => e.innerText.trim()).filter(Boolean).slice(0, 5) }));
      await p.screenshot({ path: `${OUT}/${name}-resa-empty.png` });
    }
    out.blockedNonGet = posts.length;
    const a = await c.newPage(); await a.goto(BASE + '/admin', { waitUntil: 'networkidle' }); await a.waitForTimeout(1200);
    out.admin = await a.evaluate(() => ({ text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 300), pwd: !!document.querySelector('input[type=password]'), robots: document.querySelector('meta[name=robots]')?.content }));
    await a.screenshot({ path: `${OUT}/${name}-admin.png` });
    console.log(name, JSON.stringify(out));
    await c.close();
  }
  await b.close();
})();
