// C3 figures (FR/EN):
//  1. defilement-<lang>.png : app Lovable (brief Loma), même zone en capture pleine page sans défilement vs après défilement.
//  2. sans-gpu-<lang>.png   : images/s sans carte graphique, hordeagence.com avant/après la passe perf du 17/12 (mesures c3fps-run2.txt).
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = 'c3/fig'; fs.mkdirSync(OUT, { recursive: true });
const img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const Y0 = 1700, H = 1800; // zone recadrée dans la capture 1440 px de large
const T = {
  fr: { a: 'CAPTURE PLEINE PAGE, SANS DÉFILER', b: 'MÊME ZONE, APRÈS AVOIR DÉFILÉ', tag: 'LOVABLE · BRIEF LOMA · FONDU AU DÉFILEMENT',
    ca: 'Photo d’archive, légende et texte à opacité 0 tant qu’ils ne sont pas entrés à l’écran.', cb: 'Le contenu apparaît avec un fondu d’une seconde et un glissement de 28 px.',
    note: 'Relevé le 21 décembre 2026, Chromium 1440 px. Avec « réduire les animations », le contenu est visible dès le chargement.',
    t2: 'HORDEAGENCE.COM SANS CARTE GRAPHIQUE · IMAGES PAR SECONDE', l: ['Accueil, au repos', 'Accueil, en défilant', 'L’agence, au repos', 'L’agence, en défilant'], av: 'Avant la passe de performance', ap: 'Après (version en ligne)',
    n2: 'Chromium sans accélération matérielle, processeur ralenti ×4, écran de bureau 1350 px. Même visuel avant et après. 60 = fluide.' },
  en: { a: 'FULL-PAGE CAPTURE, NO SCROLLING', b: 'SAME AREA, AFTER SCROLLING', tag: 'LOVABLE · LOMA BRIEF · FADE ON SCROLL',
    ca: 'Archive photo, caption and text sit at opacity 0 until they enter the screen.', cb: 'The content appears with a one-second fade and a 28 px slide.',
    note: 'Captured on 21 December 2026, Chromium at 1440 px. With “reduce motion”, the content is visible from the start.',
    t2: 'HORDEAGENCE.COM WITHOUT A GRAPHICS CARD · FRAMES PER SECOND', l: ['Home, at rest', 'Home, scrolling', 'About, at rest', 'About, scrolling'], av: 'Before the performance pass', ap: 'After (live version)',
    n2: 'Chromium without hardware acceleration, CPU slowed ×4, 1350 px desktop screen. Same visuals before and after. 60 = smooth.' },
};
const FPS = [[25.4, 60.3], [18.7, 54.5], [17.8, 53.2], [12.9, 49.2]];
const css = `*{box-sizing:border-box}body{margin:0;background:#f0e9df;font-family:'DejaVu Sans',sans-serif;color:#121212;width:1520px;padding:36px 40px 30px}
.tag{display:inline-block;font:700 15px 'DejaVu Sans Mono';letter-spacing:.08em;border:2px solid #121212;padding:6px 10px;background:#f7f3ea}
.row{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:14px}.hd{font:700 14px 'DejaVu Sans Mono';letter-spacing:.08em;margin:22px 0 8px}
.cell{border:4px solid #121212;height:${Math.round(H * 692 / 1440)}px;overflow:hidden;position:relative;background:#e5ddd2}
.cell img{position:absolute;left:0;width:100%;top:${-Math.round(Y0 * 692 / 1440)}px}
.cap{font-size:20px;margin:10px 0 0}.note{margin-top:22px;font-size:16px;color:#3c3a38}
.bar{display:grid;grid-template-columns:260px 1fr;align-items:center;gap:18px;margin:16px 0}.lbl{font-size:21px}
.track{position:relative;height:30px;margin:4px 0}.fill{height:100%;display:flex;align-items:center;justify-content:flex-end;padding-right:10px;font:700 17px 'DejaVu Sans Mono';border:3px solid #121212}
.av .fill{background:#f7f3ea}.ap .fill{background:#d4f73a}.grid{position:absolute;top:-6px;bottom:-6px;border-left:2px dashed #2436d4}
.legend{display:flex;gap:26px;font-size:18px;margin:18px 0 0}.sw{display:inline-block;width:22px;height:18px;border:3px solid #121212;vertical-align:-3px;margin-right:8px}`;
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1520, height: 400 } });
  const A = img('c3/loma/lovable-fullpage-noscroll.png'), B = img('c3/loma/lovable-fullpage-scrolled.png');
  for (const lang of ['fr', 'en']) {
    const t = T[lang];
    await p.setContent(`<html><head><style>${css}</style></head><body><span class="tag">${t.tag}</span>
      <div class="row"><div><div class="hd">${t.a}</div><div class="cell"><img src="${A}"></div><p class="cap">${t.ca}</p></div>
      <div><div class="hd">${t.b}</div><div class="cell"><img src="${B}"></div><p class="cap">${t.cb}</p></div></div><p class="note">${t.note}</p></body></html>`);
    await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/defilement-${lang}.png`, fullPage: true });
    const W = 1100, x = (v) => Math.round((v / 60) * W);
    const bars = FPS.map((f, i) => `<div class="bar"><div class="lbl">${t.l[i]}</div><div>
      <div class="track av"><div class="fill" style="width:${x(f[0])}px">${String(f[0]).replace('.', lang === 'fr' ? ',' : '.')}</div><div class="grid" style="left:${W}px"></div></div>
      <div class="track ap"><div class="fill" style="width:${x(f[1])}px">${String(f[1]).replace('.', lang === 'fr' ? ',' : '.')}</div><div class="grid" style="left:${W}px"></div></div></div></div>`).join('');
    await p.setContent(`<html><head><style>${css}</style></head><body><span class="tag">${t.t2}</span>${bars}
      <div class="legend"><span><i class="sw" style="background:#f7f3ea"></i>${t.av}</span><span><i class="sw" style="background:#d4f73a"></i>${t.ap}</span><span><i class="sw" style="border:0;border-left:2px dashed #2436d4;width:4px"></i>60</span></div><p class="note">${t.n2}</p></body></html>`);
    await p.waitForTimeout(200); await p.screenshot({ path: `${OUT}/sans-gpu-${lang}.png`, fullPage: true });
  }
  await b.close();
})();
