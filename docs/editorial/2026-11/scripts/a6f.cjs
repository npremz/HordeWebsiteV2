// A6 figures: desktop first screens, mobile first screens, and a FR/EN measures chart (page weight, axe errors).
const { chromium } = require('playwright-core'); const fs = require('fs');
const S = __dirname + '/a6', OUT = __dirname + '/a6fig'; fs.mkdirSync(OUT, { recursive: true });
const FRAME = '#f4efe6', COBALT = '#2b3fd6', LIME = '#d4ff3a', INK = '#111', LAV = '#b3a6e6', GREY = '#bfb9b1';
const css = `*{box-sizing:border-box;margin:0}body{background:${FRAME};font-family:'DejaVu Sans',sans-serif;color:${INK}}
.wrap{padding:36px;display:inline-block}.grid{display:grid;gap:26px;align-items:start}
.shot{box-shadow:0 0 0 1px rgba(0,0,0,.15);overflow:hidden}.shot img{display:block;width:100%}
.tag{display:inline-block;margin-bottom:10px;background:${INK};color:${FRAME};font:600 15px/1 'DejaVu Sans Mono',monospace;padding:7px 12px;border-radius:999px;letter-spacing:.04em}
.chart{width:1400px;display:grid;grid-template-columns:1fr 1fr;gap:70px;padding:10px}
.chart h3{font:700 20px 'DejaVu Sans',sans-serif;margin-bottom:6px}.chart .sub{font:14px 'DejaVu Sans Mono',monospace;color:#555;margin-bottom:22px}
.row{display:grid;grid-template-columns:130px 1fr;align-items:center;gap:14px;margin:14px 0}.row .n{font:600 16px 'DejaVu Sans Mono',monospace}
.bar{height:38px;background:${COBALT};position:relative}.bar.l{background:${LIME};border:2px solid ${INK}}.bar span{position:absolute;left:calc(100% + 10px);top:8px;font:700 17px 'DejaVu Sans Mono',monospace;white-space:nowrap}
.note{font:13px 'DejaVu Sans Mono',monospace;color:#444;margin-top:4px}`;
const T = [['lovable', 'LOVABLE'], ['bolt', 'BOLT'], ['v0', 'V0'], ['figma', 'FIGMA MAKE']];
const L = {
  fr: { w: 'Poids de la page d’accueil sur mobile', ws: 'mégaoctets transférés, après défilement complet', a: 'Erreurs d’accessibilité sur l’accueil', as: 'éléments en erreur, axe-core 4.14, WCAG 2.2 A/AA', nophoto: 'aucune photo', mb: ' Mo' },
  en: { w: 'Home page weight on mobile', ws: 'megabytes transferred, after full scroll', a: 'Accessibility errors on the home page', as: 'failing elements, axe-core 4.14, WCAG 2.2 A/AA', nophoto: 'no photos at all', mb: ' MB' },
};
const W = { lovable: 2.7, bolt: 0.5, v0: 13.3, figma: 10.2 }, A = { lovable: 10, bolt: 60, v0: 1, figma: 10 };
const chart = l => { const t = L[l]; const fmt = v => (l === 'fr' ? String(v).replace('.', ',') : v) + t.mb;
  return `<div class="chart"><div><h3>${t.w}</h3><div class="sub">${t.ws}</div>${T.map(([k, n]) => `<div class="row"><div class="n">${n}</div><div><div class="bar${k === 'v0' || k === 'figma' ? '' : ' l'}" style="width:${W[k] / 13.3 * 470}px"><span>${fmt(W[k])}</span></div>${k === 'bolt' ? `<div class="note">${t.nophoto}</div>` : ''}</div></div>`).join('')}</div>
  <div><h3>${t.a}</h3><div class="sub">${t.as}</div>${T.map(([k, n]) => `<div class="row"><div class="n">${n}</div><div><div class="bar${k === 'bolt' ? '' : ' l'}" style="width:${Math.max(A[k] / 60 * 470, 6)}px"><span>${A[k]}</span></div></div></div>`).join('')}</div></div>`; };
const figs = {
  'premiers-ecrans': `<div class="grid" style="grid-template-columns:repeat(2,760px)">${T.map(([k, n]) => `<div><span class="tag">${n}</span><div class="shot"><img src="file://${S}/${k}-desk-fold.png"></div></div>`).join('')}</div>`,
  'mobile': `<div class="grid" style="grid-template-columns:repeat(4,330px)">${T.map(([k, n]) => `<div><span class="tag">${n}</span><div class="shot"><img src="file://${S}/${k}-mob-fold.png"></div></div>`).join('')}</div>`,
  'mesures-fr': chart('fr'), 'mesures-en': chart('en'),
};
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox', '--allow-file-access-from-files'] });
  for (const [n, body] of Object.entries(figs)) {
    const p = await b.newPage({ viewport: { width: 1700, height: 1000 }, deviceScaleFactor: 1.5 });
    fs.writeFileSync(`${OUT}/${n}.html`, `<!doctype html><meta charset=utf-8><style>${css}</style><div class="wrap">${body}</div>`);
    await p.goto(`file://${OUT}/${n}.html`); await p.waitForTimeout(500);
    await p.locator('.wrap').screenshot({ path: `${OUT}/${n}.png` }); await p.close(); console.log('fig', n);
  }
  await b.close();
})();
