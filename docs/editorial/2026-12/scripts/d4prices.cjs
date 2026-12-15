// Read Bolt pricing from a Belgian connection (fr-BE), monthly + yearly toggle; dump visible text.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ locale: 'fr-BE', viewport: { width: 1440, height: 1000 } });
  const p = await c.newPage();
  fs.mkdirSync('d4', { recursive: true });
  await p.goto('https://bolt.new/pricing', { waitUntil: 'networkidle', timeout: 60000 }); await p.waitForTimeout(2500);
  fs.writeFileSync('d4/pricing-default.txt', await p.evaluate(() => document.body.innerText));
  await p.screenshot({ path: 'd4/pricing.png', fullPage: true });
  const yr = await p.evaluate(() => { const els = [...document.querySelectorAll('button,[role=tab],[role=radio],label,span,div')].filter(e => /^yearly/i.test(e.textContent.trim()) && e.textContent.trim().length < 40); const e = els.find(e => e.matches('button,[role=tab],[role=radio],label')) || els[els.length-1]; if (!e) return 'none'; e.click(); return e.tagName + ':' + e.textContent.trim(); }); console.log('yearly', yr); await p.waitForTimeout(1500);
  await p.screenshot({ path: 'd4/pricing-yearly.png', clip: { x: 0, y: 0, width: 1440, height: 1000 } }); const sel = await p.evaluate(() => [...document.querySelectorAll('select,[role=combobox],button')].map(e => e.textContent.trim()).filter(t => /M tokens|tokens/i.test(t)).slice(0,10)); console.log(JSON.stringify(sel));
  fs.writeFileSync('d4/pricing-yearly.txt', await p.evaluate(() => document.body.innerText));
  for (const q of ['What are the token limits on the Free plan?', 'Do tokens roll over from month to month?', 'What’s the difference between monthly and annual billing?']) { try { await p.getByText(q).first().click(); await p.waitForTimeout(700); } catch (e) {} }
  fs.writeFileSync('d4/pricing-faq.txt', await p.evaluate(() => document.body.innerText));
  for (const lab of []) {
    const l = p.getByText(lab, { exact: true }).first();
    if (await l.count()) { try { await l.click({ timeout: 3000 }); await p.waitForTimeout(1200); fs.writeFileSync(`d4/pricing-${lab}.txt`, await p.evaluate(() => document.body.innerText)); console.log('clicked', lab); } catch (e) { console.log('noclick', lab); } }
  }
  console.log(p.url());
  await b.close();
})();
