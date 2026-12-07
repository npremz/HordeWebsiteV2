// D1 figures: Horde Loma vs Claude Code Loma (first screens), and Claude Code's invented info vs placeholder. GET only.
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = 'd1/fig/'; fs.mkdirSync(OUT, { recursive: true });
const L = {
  fr: { horde: 'LOMA × HORDE · EN LIGNE', cc: 'CLAUDE CODE · MÊME BRIEF', cap1: 'Premier écran à 1440 px, décembre 2026',
    a: ['Fraunces en italique, la police choisie aussi par Lovable', 'Photo en arche, boutons arrondis : le brief demandait « aucun arrondi »', '« Jazz » : absent du brief, et Loma programme du funk'],
    soirees: 'PROCHAINES SOIRÉES', footer: 'PIED DE PAGE', b: ['Quatre concerts fictifs, avec noms de musiciens', 'Adresse laissée « à compléter », visible', 'Horaires d’exemple affichés comme réels'] },
  en: { horde: 'LOMA × HORDE · LIVE', cc: 'CLAUDE CODE · SAME BRIEF', cap1: 'First screen at 1440 px, December 2026',
    a: ['Fraunces italic, the typeface Lovable picked too', 'Arched photo, rounded buttons: the brief asked for “no rounding”', '“Jazz”: not in the brief, and Loma books funk'],
    soirees: 'UPCOMING NIGHTS', footer: 'FOOTER', b: ['Four fictional concerts, with musicians’ names', 'Address left “to be completed”, in plain sight', 'Sample opening hours shown as real'] } };
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-BE' });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage();
  await p.goto('https://loma.hordeagence.com/', { waitUntil: 'networkidle', timeout: 60000 }); await p.waitForTimeout(2500);
  await p.screenshot({ path: OUT + 'horde-fold.png' });
  await p.goto('http://127.0.0.1:8766/index.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.screenshot({ path: OUT + 'cc-fold.png' });
  for (let y = 0; y < 9000; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(40); }
  await p.addStyleTag({ content: 'header,.skip-link,[class*="skip"],a[href="#contenu"],a[href="#main"]{display:none!important}' });
  await p.evaluate(() => { for (const e of document.querySelectorAll('body *')) { const cs = getComputedStyle(e); if ((cs.position === 'fixed' || cs.position === 'sticky') && e.tagName !== 'FOOTER') e.style.display = 'none'; } });
  const box = await p.evaluate(() => {
    const sec = [...document.querySelectorAll('h2')].find(h => /prochaines/i.test(h.innerText)).closest('section');
    const list = [...sec.querySelectorAll('li, article, a')].filter(e => /Saudade/.test(e.innerText))[0];
    const sb = sec.getBoundingClientRect(); const lb = list.getBoundingClientRect();
    const all = [...document.querySelectorAll('footer *')];
    const addr = all.filter(e => /compléter/.test(e.innerText) && e.children.length === 0)[0] || all.filter(e => /compléter/.test(e.innerText)).pop();
    const hrs = all.filter(e => /^\s*horaires\s*$/i.test(e.innerText))[0];
    const adrHead = all.filter(e => /^\s*adresse\s*$/i.test(e.innerText))[0];
    const ab = adrHead.getBoundingClientRect(), hb = hrs.getBoundingClientRect(), xb = addr.getBoundingClientRect();
    const hcol = hrs.parentElement.getBoundingClientRect();
    return { s: { x: sb.x, y: sb.y + scrollY, w: sb.width, h: sb.height, ly: lb.y - sb.y, lx: lb.x - sb.x },
      f: { x: ab.x - 40, y: ab.y + scrollY - 40, w: Math.max(hcol.right, hb.right) + 340 - ab.x, h: Math.max(hcol.bottom, xb.bottom) - ab.y + 80,
           ax: xb.x - ab.x + 40, ay: xb.y - ab.y + 40, hx: hb.x - ab.x + 40, hy: hb.y - ab.y + 40 } }; });
  console.log(JSON.stringify(box));
  await p.screenshot({ path: OUT + 'cc-soirees.png', fullPage: true, clip: { x: box.s.x, y: box.s.y, width: box.s.w, height: box.s.h } });
  await p.screenshot({ path: OUT + 'cc-footer.png', fullPage: true, clip: { x: box.f.x, y: box.f.y, width: box.f.w, height: box.f.h } });
  const pct = (v, t) => (100 * v / t).toFixed(1);
  const P2 = [[1, pct(box.s.lx - 70, box.s.w), pct(box.s.ly + 10, box.s.h)]];
  const P3 = [[2, pct(box.f.ax - 70, box.f.w), pct(box.f.ay - 10, box.f.h)], [3, pct(box.f.hx - 70, box.f.w), pct(box.f.hy - 10, box.f.h)]];
  const img = f => 'data:image/png;base64,' + fs.readFileSync(OUT + f).toString('base64');
  const css = `body{margin:0;background:#f0e9df;font-family:'DejaVu Sans',sans-serif;color:#121212}.wrap{padding:48px;display:flex;flex-direction:column;gap:28px;width:1744px}
  .tag{display:inline-block;font:700 22px 'DejaVu Sans Mono',monospace;letter-spacing:.06em;padding:8px 14px;background:#121212;color:#f7f3ea;margin-bottom:12px}.tag.l{background:#d4f73a;color:#121212}
  .shot{position:relative;border:3px solid #121212}.shot img{display:block;width:100%}
  .pin{position:absolute;width:56px;height:56px;border-radius:50%;background:#2436d4;color:#fff;font:700 30px 'DejaVu Sans',sans-serif;display:flex;align-items:center;justify-content:center;border:4px solid #fff;box-shadow:0 0 0 3px #121212}
  .legend{display:flex;flex-direction:column;gap:10px;font-size:26px;line-height:1.3}.legend b{display:inline-flex;width:40px;height:40px;border-radius:50%;background:#2436d4;color:#fff;align-items:center;justify-content:center;margin-right:12px;font-size:22px}
  .row{display:flex;gap:28px;align-items:flex-start}.col{flex:1}`;
  for (const lg of ['fr', 'en']) {
    const t = L[lg];
    const pins = (arr) => arr.map(([n, x, y]) => `<div class="pin" style="left:${x}%;top:${y}%">${n}</div>`).join('');
    const h1 = `<html><head><style>${css}</style></head><body><div class="wrap"><div class="row">
      <div class="col"><span class="tag l">${t.horde}</span><div class="shot"><img src="${img('horde-fold.png')}"></div></div>
      <div class="col"><span class="tag">${t.cc}</span><div class="shot"><img src="${img('cc-fold.png')}">${pins([[1, 37, 60], [2, 50, 20], [3, 36, 13]])}</div></div></div>
      <div class="legend">${t.a.map((s, i) => `<div><b>${i + 1}</b>${s}</div>`).join('')}</div></div></body></html>`;
    await p.setViewportSize({ width: 1840, height: 900 }); await p.setContent(h1); await p.waitForTimeout(300);
    await p.screenshot({ path: OUT + `premiers-ecrans-${lg}.png`, fullPage: true });
    const h2 = `<html><head><style>${css}</style></head><body><div class="wrap">
      <div><span class="tag">${t.soirees}</span><div class="shot"><img src="${img('cc-soirees.png')}">${pins(P2)}</div></div>
      <div><span class="tag">${t.footer}</span><div class="shot"><img src="${img('cc-footer.png')}">${pins(P3)}</div></div>
      <div class="legend">${t.b.map((s, i) => `<div><b>${i + 1}</b>${s}</div>`).join('')}</div></div></body></html>`;
    await p.setContent(h2); await p.waitForTimeout(300);
    await p.screenshot({ path: OUT + `infos-${lg}.png`, fullPage: true });
  }
  await b.close();
})();
