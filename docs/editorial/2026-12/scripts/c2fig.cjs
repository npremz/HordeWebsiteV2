// C2 figure: before/after of three AI-generated components (Lovable, Bolt, v0), fixes injected in the browser only. FR/EN.
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = 'c2/fig'; fs.mkdirSync(OUT, { recursive: true });
const img = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const T = {
  fr: { head: ['AVANT · TEL QUE GÉNÉRÉ', 'APRÈS · NOTRE CORRECTION'],
    rows: [
      ['LOVABLE · CHAMP NEWSLETTER, AU CLAVIER', 'Le champ a le focus, mais rien ne le montre.', 'Un contour sombre de 2 px, décalé du champ.'],
      ['BOLT · FICHE COCKTAIL, AU CLAVIER', 'Contour corail de 1 px : contraste 2,3:1 sur le sable.', 'Contour brun-noir de 2 px : contraste 13:1.'],
      ['V0 · CARTE, ÉCRAN DE 320 PX (ZOOM 400 %)', 'Le « + » qui ouvre la fiche sort de l’écran.', 'Colonne de titre autorisée à rétrécir, titre un peu plus petit.'],
    ], note: 'Corrections appliquées dans le navigateur pour la capture ; les apps en ligne n’ont pas été modifiées. 17 décembre 2026.' },
  en: { head: ['BEFORE · AS GENERATED', 'AFTER · OUR FIX'],
    rows: [
      ['LOVABLE · NEWSLETTER FIELD, BY KEYBOARD', 'The field has focus, but nothing shows it.', 'A dark 2 px outline, offset from the field.'],
      ['BOLT · COCKTAIL CARD, BY KEYBOARD', '1 px coral outline: 2.3:1 contrast on sand.', '2 px dark brown outline: 13:1 contrast.'],
      ['V0 · MENU, 320 PX SCREEN (400% ZOOM)', 'The “+” that opens the card falls off the screen.', 'Title column allowed to shrink, title slightly smaller.'],
    ], note: 'Fixes applied in the browser for the capture; the live apps were not changed. 17 December 2026.' },
};
const SRC = [['c2/ba/lovable-email-avant.png', 'c2/ba/lovable-email-apres.png', '100%'], ['c2/ba/bolt-card-avant.png', 'c2/ba/bolt-card-apres.png', '100%'], ['c2/ba/v0-carte-avant.png', 'c2/ba/v0-carte-apres.png', '320px']];
const css = `*{box-sizing:border-box}body{margin:0;background:#f0e9df;font-family:'DejaVu Sans',sans-serif;color:#121212;width:1520px;padding:36px 40px 30px}
.tag{display:inline-block;font:700 15px 'DejaVu Sans Mono';letter-spacing:.08em;border:2px solid #121212;padding:6px 10px;background:#f7f3ea}
.row{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:14px;align-items:start}
.cell{border:4px solid #121212;background:#e5ddd2;display:flex;justify-content:center;align-items:flex-start;overflow:hidden}
.cell img{display:block;max-width:100%;height:auto;flex:none}
.cap{font-size:20px;margin:10px 0 0;display:flex;gap:10px;align-items:flex-start}
.cap b{flex:none;font:700 14px 'DejaVu Sans Mono';padding:3px 7px;border:2px solid #121212}
.ko b{background:#f7f3ea}.ok b{background:#d4f73a}
.blk{margin-top:30px}.hd{display:grid;grid-template-columns:1fr 1fr;gap:28px;font:700 14px 'DejaVu Sans Mono';letter-spacing:.08em;margin-top:22px}
.note{margin-top:26px;font-size:16px;color:#3c3a38}`;
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1520, height: 400 } });
  for (const lang of ['fr', 'en']) {
    const t = T[lang];
    const blocks = t.rows.map((r, i) => `<div class="blk"><span class="tag">${r[0]}</span>
      <div class="row"><div><div class="cell" style="${i === 2 ? 'height:400px' : ''}"><img src="${img(SRC[i][0])}" style="width:${SRC[i][2]}"></div><p class="cap ko"><b>${lang === 'fr' ? 'AVANT' : 'BEFORE'}</b>${r[1]}</p></div>
      <div><div class="cell" style="${i === 2 ? 'height:400px' : ''}"><img src="${img(SRC[i][1])}" style="width:${SRC[i][2]}"></div><p class="cap ok"><b>${lang === 'fr' ? 'APRÈS' : 'AFTER'}</b>${r[2]}</p></div></div></div>`).join('');
    await p.setContent(`<html><head><style>${css}</style></head><body>${blocks}<p class="note">${t.note}</p></body></html>`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${OUT}/clavier-${lang}.png`, fullPage: true });
  }
  await b.close();
})();
