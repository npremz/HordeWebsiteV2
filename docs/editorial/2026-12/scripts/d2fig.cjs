// D2 figures: Horde Loma vs Antigravity Loma (first screens); invented info + mobile sheet bug. GET only.
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = 'd2/fig/'; fs.mkdirSync(OUT, { recursive: true });
const AG = 'http://127.0.0.1:8767/';
const L = {
  fr: { horde: 'LOMA × HORDE · EN LIGNE', ag: 'ANTIGRAVITY · MÊME BRIEF', 
    a: ['Cormorant, la famille de police choisie aussi par v0', 'La même photo que notre version, en demi-écran : une mise en page vue sur mille sites de bar', 'Une offre en carte flottante, posée sur la photo'],
    foot: 'PIED DE PAGE', sheet: 'FICHE COCKTAIL · MOBILE',
    b: ['« Rue du Bailli 42 » : la même rue que celle inventée par Lovable', 'La mention « indicatifs, à confirmer » reste visible', 'Un compte Instagram, @leloma.brussels, sorti de nulle part', 'Sur mobile, la photo s’arrête avant le bord droit'] },
  en: { horde: 'LOMA × HORDE · LIVE', ag: 'ANTIGRAVITY · SAME BRIEF',
    a: ['Cormorant, the typeface family v0 picked too', 'The same photo as our version, on half the screen: a layout seen on a thousand bar sites', 'An offer in a floating card, set on the photo'],
    foot: 'FOOTER', sheet: 'COCKTAIL SHEET · MOBILE',
    b: ['“Rue du Bailli 42”: the same street Lovable invented', 'The “indicative, to be confirmed” note stays visible', 'An Instagram account, @leloma.brussels, out of nowhere', 'On mobile, the photo stops short of the right edge'] } };
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-BE' });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage();
  await p.goto('https://loma.hordeagence.com/', { waitUntil: 'networkidle', timeout: 60000 }); await p.waitForTimeout(2500);
  await p.screenshot({ path: OUT + 'horde-fold.png' });
  await p.goto(AG + 'index.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(900);
  await p.screenshot({ path: OUT + 'ag-fold.png' });
  for (let y = 0; y < 12000; y += 400) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(30); }
  await p.evaluate(() => { for (const e of document.querySelectorAll('body *')) { const cs = getComputedStyle(e); if ((cs.position === 'fixed' || cs.position === 'sticky') && e.tagName !== 'FOOTER') e.style.display = 'none'; } });
  const fb = await p.evaluate(() => { const f = document.querySelector('footer'); const r = f.getBoundingClientRect();
    const find = re => { const w = document.createTreeWalker(f, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (re.test(n.textContent)) { const rg = document.createRange(); rg.selectNodeContents(n); const q = rg.getBoundingClientRect(); return { x: q.x - r.x, y: q.y - r.y }; } } return null; };
    return { x: r.x, y: r.y + scrollY, w: r.width, h: Math.min(r.height, 900), addr: find(/Bailli/), note: find(/indicatif/i), insta: find(/@leloma/) }; });
  console.log(JSON.stringify(fb));
  await p.screenshot({ path: OUT + 'ag-footer.png', fullPage: true, clip: { x: fb.x, y: fb.y, width: fb.w, height: fb.h } });
  const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'fr-BE' });
  await m.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const q = await m.newPage(); await q.goto(AG + 'carte.html', { waitUntil: 'networkidle' });
  await q.locator('text=Pornstar Martini').first().scrollIntoViewIfNeeded(); await q.locator('text=Pornstar Martini').first().tap(); await q.waitForTimeout(900);
  await q.screenshot({ path: OUT + 'ag-sheet-mob.png' });
  const img = f => 'data:image/png;base64,' + fs.readFileSync(OUT + f).toString('base64');
  const css = `body{margin:0;background:#f0e9df;font-family:'DejaVu Sans',sans-serif;color:#121212}.wrap{padding:48px;display:flex;flex-direction:column;gap:28px;width:1744px}
  .tag{display:inline-block;font:700 22px 'DejaVu Sans Mono',monospace;letter-spacing:.06em;padding:8px 14px;background:#121212;color:#f7f3ea;margin-bottom:12px}.tag.l{background:#d4f73a;color:#121212}
  .shot{position:relative;border:3px solid #121212}.shot img{display:block;width:100%}
  .pin{position:absolute;width:56px;height:56px;border-radius:50%;background:#2436d4;color:#fff;font:700 30px 'DejaVu Sans',sans-serif;display:flex;align-items:center;justify-content:center;border:4px solid #fff;box-shadow:0 0 0 3px #121212}
  .legend{display:flex;flex-direction:column;gap:10px;font-size:26px;line-height:1.3}.legend b{display:inline-flex;width:40px;height:40px;border-radius:50%;background:#2436d4;color:#fff;align-items:center;justify-content:center;margin-right:12px;font-size:22px}
  .row{display:flex;gap:28px;align-items:flex-start}.col{flex:1}`;
  const pins = arr => arr.map(([n, x, y]) => `<div class="pin" style="left:${x}%;top:${y}%">${n}</div>`).join('');
  const pct = (v, t) => (100 * v / t).toFixed(1);
  const fp = [];
  if (fb.addr) fp.push([1, pct(fb.addr.x + 184, fb.w), pct(fb.addr.y - 12, fb.h)]);
  if (fb.note) fp.push([2, pct(fb.note.x + 184, fb.w), pct(fb.note.y + 14, fb.h)]);
  if (fb.insta) fp.push([3, pct(fb.insta.x + 200, fb.w), pct(fb.insta.y - 24, fb.h)]);
  for (const lg of ['fr', 'en']) {
    const t = L[lg];
    const h1 = `<html><head><style>${css}</style></head><body><div class="wrap"><div class="row">
      <div class="col"><span class="tag l">${t.horde}</span><div class="shot"><img src="${img('horde-fold.png')}"></div></div>
      <div class="col"><span class="tag">${t.ag}</span><div class="shot"><img src="${img('ag-fold.png')}">${pins([[1, 36, 30], [2, 52, 45], [3, 82, 78]])}</div></div></div>
      <div class="legend">${t.a.map((s, i) => `<div><b>${i + 1}</b>${s}</div>`).join('')}</div></div></body></html>`;
    await p.setViewportSize({ width: 1840, height: 900 }); await p.setContent(h1); await p.waitForTimeout(300);
    await p.screenshot({ path: OUT + `premiers-ecrans-${lg}.png`, fullPage: true });
    const h2 = `<html><head><style>${css}</style></head><body><div class="wrap"><div class="row">
      <div style="flex:3"><span class="tag">${t.foot}</span><div class="shot"><img src="${img('ag-footer.png')}">${pins(fp)}</div></div>
      <div style="flex:1"><span class="tag">${t.sheet}</span><div class="shot"><img src="${img('ag-sheet-mob.png')}">${pins([[4, 78, 40]])}</div></div></div>
      <div class="legend">${t.b.map((s, i) => `<div><b>${i + 1}</b>${s}</div>`).join('')}</div></div></body></html>`;
    await p.setContent(h2); await p.waitForTimeout(300);
    await p.screenshot({ path: OUT + `infos-${lg}.png`, fullPage: true });
  }
  await b.close();
})();
