// Relevé des prix builders/IA depuis la Belgique (fr-BE), vue annuelle quand un bouton existe.
// Usage : node prices-dec.cjs  → écrit <outil>.txt + <outil>.png dans le dossier courant.
const { chromium } = require('playwright-core');
const fs = require('fs');
const EXE = fs.readFileSync(__dirname + '/chpath', 'utf8').trim();
const pages = [
  { name: 'wix', url: 'https://fr.wix.com/pricing', allowPost: true, toggles: [] },
  { name: 'framer', url: 'https://www.framer.com/pricing', toggles: ['text=Yearly billing', 'button:has-text("Yearly")', '[role=switch]'] },
  { name: 'webflow', url: 'https://webflow.com/pricing', toggles: [] },
  { name: 'lovable', url: 'https://lovable.dev/fr/pricing', toggles: ['button:has-text("Annuel")', 'text=Annuel', 'button:has-text("Annual")'] },
];
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  for (const pg of pages) {
    const ctx = await b.newContext({ locale: 'fr-BE', timezoneId: 'Europe/Brussels', viewport: { width: 1440, height: 1000 } });
    if (!pg.allowPost) await ctx.route('**/*', r => r.request().method() !== 'GET' ? r.abort() : r.continue());
    const p = await ctx.newPage();
    try {
      await p.goto(pg.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await p.waitForTimeout(10000);
      fs.writeFileSync(pg.name + '_default.txt', p.url() + '\n' + await p.evaluate(() => document.body.innerText));
      let used = null;
      for (const s of pg.toggles) {
        try { const l = p.locator(s).first(); if (await l.count()) { await l.click({ timeout: 4000 }); await p.waitForTimeout(3000); used = s; break; } } catch (e) {}
      }
      fs.writeFileSync(pg.name + '.txt', p.url() + '\ntoggle=' + used + '\n' + await p.evaluate(() => document.body.innerText));
      await p.screenshot({ path: pg.name + '.png' });
      console.log('ok', pg.name, p.url(), 'toggle', used);
    } catch (e) { console.log('ERR', pg.name, e.message.slice(0, 120)); }
    await ctx.close();
  }
  await b.close();
})();
