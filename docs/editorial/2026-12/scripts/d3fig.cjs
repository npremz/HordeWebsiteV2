// D3 figures: structure schema (FR/EN) + annotated catalogue crops (guidance, list) from local 42DS runserver :8768. Non-GET blocked.
const { chromium } = require('playwright-core'); const fs = require('fs');
const B = 'http://127.0.0.1:8768/__design_system__/';
const OUT = 'd3/fig'; fs.mkdirSync(OUT, { recursive: true });
const T = {
  fr: {
    layers: [
      ['01', 'Fondations', 'FOUNDATIONS.md', ['Une police : Roboto Flex', 'Tout en rem, zoom respecté', 'Clair et sombre, contraste 4,5:1', 'Une couleur dit toujours un état']],
      ['02', 'Tokens', 'tokens.css', ['105 variables --ds42-*', 'Couleurs, espacements, rayons', 'Typographie, cadres, modales', 'Aucune valeur en dur ailleurs']],
      ['03', 'Composants', '{% ds_… %}', ['38 balises Django', '45 icônes 12 × 12', 'Un catalogue qui les montre tous', 'Pour chacun : quand, quand pas, quoi à la place']],
      ['04', 'Règles pour l’agent', 'AGENTS.md + skill', ['Existant > variante > composition > nouveau', '4 étapes : intention, parcours, écrans, vérification', '3 modèles de page validés', '19 règles, dont 16 obligatoires']],
    ],
    out: 'Un écran cohérent, sans tout redécider', foot: 'Design system 42 Belgium, version 0.59.1, décembre 2026',
    g: { tag: 'CATALOGUE · BUTTON', pins: ['Quand le prendre, quand pas, et quoi prendre à la place', 'La même consigne pour chaque variante'] },
    l: { tag: 'CATALOGUE · LISTES', pins: ['Filtres avec leur compte, sans rechargement', 'États en texte et en couleur, jamais la couleur seule', 'Actions alignées, l’action risquée signalée'] },
  },
  en: {
    layers: [
      ['01', 'Foundations', 'FOUNDATIONS.md', ['One typeface: Roboto Flex', 'Everything in rem, zoom respected', 'Light and dark, 4.5:1 contrast', 'A colour always says a state']],
      ['02', 'Tokens', 'tokens.css', ['105 --ds42-* variables', 'Colours, spacing, radii', 'Type, frames, modals', 'No hard-coded value anywhere else']],
      ['03', 'Components', '{% ds_… %}', ['38 Django tags', '45 icons, 12 × 12', 'A catalogue that shows them all', 'For each: when, when not, what instead']],
      ['04', 'Rules for the agent', 'AGENTS.md + skill', ['Existing > variant > composition > new', '4 steps: intent, flows, screens, check', '3 validated page patterns', '19 rules, 16 of them mandatory']],
    ],
    out: 'A consistent screen, without deciding everything again', foot: '42 Belgium design system, version 0.59.1, December 2026',
    g: { tag: 'CATALOGUE · BUTTON', pins: ['When to use it, when not, and what to use instead', 'The same guidance for every variant'] },
    l: { tag: 'CATALOGUE · LISTS', pins: ['Filters with their counts, no reload', 'States in words and colour, never colour alone', 'Aligned actions, the risky one flagged'] },
  },
};
const css = `*{box-sizing:border-box}body{margin:0;background:#f0e9df;font-family:'DejaVu Sans',sans-serif;color:#121212}
.pin{position:absolute;width:44px;height:44px;border-radius:50%;background:#d4f73a;border:3px solid #121212;font:700 22px 'DejaVu Sans';display:flex;align-items:center;justify-content:center}
.leg{display:flex;gap:28px;flex-wrap:wrap;padding:18px 40px 28px;font-size:21px}.leg span{display:flex;gap:10px;align-items:center}.leg b{display:inline-flex;width:32px;height:32px;border-radius:50%;background:#d4f73a;border:2px solid #121212;align-items:center;justify-content:center;font-size:16px;flex:none}
.tag{display:inline-block;margin:28px 40px 14px;font:700 16px 'DejaVu Sans Mono';letter-spacing:.08em;border:2px solid #121212;padding:6px 10px;background:#f7f3ea}`;
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage();
  // raw crops
  await p.goto(B + 'primitives/button/', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  const g = await p.evaluate(() => { const h = [...document.querySelectorAll('h2')].find(e => /Quand l/.test(e.textContent)); const t = document.querySelector('main table') || document.querySelector('table'); const a = h.getBoundingClientRect(), z = t.getBoundingClientRect(); return { x: a.x - 20, y: a.y + scrollY - 20, w: z.right - a.x + 40, h: z.bottom - a.y + 40, ty: z.y - a.y + 20 }; });
  await p.screenshot({ path: OUT + '/raw-guide.png', clip: { x: g.x, y: g.y, width: g.w, height: g.h } });
  await p.goto(B + 'lists/', { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
  const l = await p.evaluate(() => { const h = [...document.querySelectorAll('h2')].find(e => /filtre sur place/.test(e.textContent)); const tb = document.querySelector('table'); const a = h.getBoundingClientRect(), z = tb.getBoundingClientRect(); const bad = [...document.querySelectorAll('*')].find(e => e.children.length === 0 && /^\s*Refuser\s*$/.test(e.textContent)); const st = [...document.querySelectorAll('*')].find(e => e.children.length === 0 && /ACCEPT|Accept/.test(e.textContent) && e.getBoundingClientRect().y > z.y); const tabs = [...document.querySelectorAll('*')].find(e => e.children.length <= 2 && /^\s*Tous\s*5?\s*$/.test(e.textContent)); const r = e => e.getBoundingClientRect(); return { x: a.x - 20, y: a.y + scrollY - 20, w: z.right - a.x + 40, h: z.bottom - a.y + 40, ox: a.x - 20, oy: a.y - 20, bad: bad && { x: r(bad).right, y: r(bad).y }, st: st && { x: r(st).right, y: r(st).y }, tabs: tabs && { x: r(tabs).x, y: r(tabs).y } }; });
  await p.screenshot({ path: OUT + '/raw-list.png', clip: { x: l.x, y: l.y, width: l.w, height: l.h } });
  console.log(JSON.stringify({ g, l }));
  for (const lang of ['fr', 'en']) {
    const t = T[lang];
    // schema
    const cols = t.layers.map(([n, h, f, items], i) => `<div style="flex:1;background:#f7f3ea;border:4px solid #121212;box-shadow:12px 12px 0 ${i === 3 ? '#2436d4' : '#b3a6e6'};padding:26px 24px;min-height:430px">
      <div style="font:700 18px 'DejaVu Sans Mono';color:#2436d4">${n}</div><div style="font:700 32px 'DejaVu Sans';margin:8px 0 6px">${h}</div>
      <div style="font:15px 'DejaVu Sans Mono';border:2px solid #121212;display:inline-block;padding:3px 8px;margin-bottom:18px">${f}</div>
      ${items.map(x => `<div style="font-size:20px;line-height:1.35;padding:9px 0;border-top:2px solid #12121222">${x}</div>`).join('')}</div>`).join('<div style="align-self:center;font:700 40px DejaVu Sans;color:#2436d4">→</div>');
    const sch = `<html><head><style>${css}</style></head><body style="width:1840px;padding:60px 56px 40px">
      <div style="display:flex;gap:22px;align-items:stretch">${cols}</div>
      <div style="margin:46px auto 0;width:860px;text-align:center;background:#d4f73a;border:4px solid #121212;padding:20px;font:700 28px 'DejaVu Sans'">${t.out}</div>
      <div style="margin-top:26px;text-align:center;font:15px 'DejaVu Sans Mono';color:#555">${t.foot}</div></body></html>`;
    await p.setViewportSize({ width: 1840, height: 200 }); await p.setContent(sch);
    await p.screenshot({ path: `${OUT}/structure-${lang}.png`, fullPage: true });
    // annotated crops
    const img = f => 'data:image/png;base64,' + fs.readFileSync(`${OUT}/${f}`).toString('base64');
    const pinsG = [[240, 44], [1000, g.ty - 6]];
    const pinsL = [l.tabs ? [l.tabs.x - l.ox - 52, l.tabs.y - l.oy] : [0, 140], l.st ? [l.st.x - l.ox + 10, l.st.y - l.oy - 12] : [260, 300], l.bad ? [l.bad.x - l.ox + 170, l.bad.y - l.oy - 6] : [600, 300]];
    for (const [k, f, w, pins, conf] of [['guide', 'raw-guide.png', g.w, pinsG, t.g], ['liste', 'raw-list.png', l.w, pinsL, t.l]]) {
      const html = `<html><head><style>${css}</style></head><body style="width:${w + 80}px"><div class="tag">${conf.tag}</div>
        <div style="position:relative;margin:0 40px;border:4px solid #121212;background:#fff"><img src="${img(f)}" style="display:block">
        ${pins.map(([x, y], i) => `<div class="pin" style="left:${x}px;top:${y}px">${i + 1}</div>`).join('')}</div>
        <div class="leg">${conf.pins.map((x, i) => `<span><b>${i + 1}</b>${x}</span>`).join('')}</div></body></html>`;
      await p.setViewportSize({ width: w + 80, height: 200 }); await p.setContent(html); await p.waitForTimeout(200);
      await p.screenshot({ path: `${OUT}/${k}-${lang}.png`, fullPage: true });
    }
  }
  await b.close();
})();
