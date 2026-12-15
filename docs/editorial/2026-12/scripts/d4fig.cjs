// D4 figures: annotated first screens of the Loma Bolt app (desktop + mobile, from d4audit.cjs captures) and the .bolt/memory.md excerpt (password masked). FR/EN.
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = 'd4/fig'; fs.mkdirSync(OUT, { recursive: true });
const img = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const T = {
  fr: {
    tagD: 'BOLT · ORDINATEUR, 1440 PX', tagM: 'BOLT · MOBILE, 390 PX',
    pins: ['Les cartes de cocktail recouvrent le titre et le surtitre', 'Une adresse inventée, dans une rue qui n’existe pas', 'Le badge « Made in Bolt » de l’offre gratuite, posé sur le bouton', 'Aucune photo : des verres dessinés en CSS, et un grand vide sur mobile'],
    memTag: 'DÉPÔT GITHUB · .bolt/memory.md',
    memPins: ['Le compte admin, avec l’adresse inventée et son mot de passe en clair (masqué ici)'],
  },
  en: {
    tagD: 'BOLT · DESKTOP, 1440 PX', tagM: 'BOLT · MOBILE, 390 PX',
    pins: ['Cocktail cards cover the headline and the eyebrow text', 'An invented address, on a street that does not exist', 'The free plan’s “Made in Bolt” badge, sitting on the button', 'No photos: glasses drawn in CSS, and a big gap on mobile'],
    memTag: 'GITHUB REPOSITORY · .bolt/memory.md',
    memPins: ['The admin account, with the invented address and its password in plain text (masked here)'],
  },
};
const css = `*{box-sizing:border-box}body{margin:0;background:#f0e9df;font-family:'DejaVu Sans',sans-serif;color:#121212}
.pin{position:absolute;width:44px;height:44px;border-radius:50%;background:#d4f73a;border:3px solid #121212;font:700 22px 'DejaVu Sans';display:flex;align-items:center;justify-content:center;z-index:2}
.leg{display:grid;grid-template-columns:1fr 1fr;gap:12px 28px;padding:20px 40px 30px;font-size:21px}.leg span{display:flex;gap:10px;align-items:center}.leg b{display:inline-flex;width:32px;height:32px;border-radius:50%;background:#d4f73a;border:2px solid #121212;align-items:center;justify-content:center;font-size:16px;flex:none}
.tag{display:inline-block;margin:0 0 12px;font:700 16px 'DejaVu Sans Mono';letter-spacing:.08em;border:2px solid #121212;padding:6px 10px;background:#f7f3ea}
.frame{position:relative;border:4px solid #121212;background:#fff}`;
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1520, height: 200 } });
  const D = img('d4/audit/bolt-desk-fold.png'), M = img('d4/audit/bolt-mob-fold.png');
  const sd = 0.72, sm = 0.75; // desktop 1440x900 -> 1037x648 ; mobile 390x844 -> 293x633
  // pin positions in ORIGINAL pixels: [x, y, which]
  const P = [[705, 110, 'd'], [240, 818, 'd'], [1170, 836, 'd'], [175, 200, 'm']];
  for (const lang of ['fr', 'en']) {
    const t = T[lang];
    const pin = ([x, y, w], i) => `<div class="pin" style="left:${Math.round(x * (w === 'd' ? sd : sm))}px;top:${Math.round(y * (w === 'd' ? sd : sm))}px">${i + 1}</div>`;
    const html = `<html><head><style>${css}</style></head><body style="width:1520px;padding:36px 40px 0">
      <div style="display:flex;gap:40px;align-items:flex-start">
        <div><div class="tag">${t.tagD}</div><div class="frame" style="width:${1440 * sd + 8}px"><img src="${D}" style="display:block;width:${1440 * sd}px">${P.map((q, i) => q[2] === 'd' ? pin(q, i) : '').join('')}</div></div>
        <div><div class="tag">${t.tagM}</div><div class="frame" style="width:${390 * sm + 8}px"><img src="${M}" style="display:block;width:${390 * sm}px">${P.map((q, i) => q[2] === 'm' ? pin(q, i) : '').join('')}</div></div>
      </div>
      <div class="leg" style="padding-left:0">${t.pins.map((x, i) => `<span><b>${i + 1}</b>${x}</span>`).join('')}</div></body></html>`;
    await p.setViewportSize({ width: 1520, height: 200 }); await p.setContent(html); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/premiers-ecrans-${lang}.png`, fullPage: true });
    // memory excerpt
    const lines = [
      ['26', '## Decisions, constraints &amp; rationale'], ['27', ''],
      ['28', '- Supabase database tables: menu items, site settings, reservations, newsletter subscribers'],
      ['29', '- RLS: public read for menu/settings; admin-only for reservations/subscribers and content writes'],
      ['30', '- Reservation flow: status "en attente" + confirmation screen on submit'],
      ['31', '- Newsletter: dedupe by email, confirmation message'],
      ['32', '- Admin content editable: menu (name, description, price, photo, taste gauges, …'],
      ['33', '- Admin account created: `patrick@loma.club` / `<span style="background:#121212;color:#121212;border-radius:2px">••••••••</span>` (Supabase auth; …)', true],
      ['34', '- Performance/accessibility/SEO expected; hero photos optimized to avoid re-renders; …'],
    ];
    const mem = `<html><head><style>${css}</style></head><body style="width:1320px;padding:36px 40px 0">
      <div class="tag">${t.memTag}</div>
      <div class="frame" style="background:#121212;color:#f7f3ea;font:19px/1.75 'DejaVu Sans Mono';padding:22px 28px 22px 16px">
        ${lines.map(([n, l, hi]) => `<div style="display:flex;gap:18px;${hi ? 'background:#2436d4;margin:0 -28px 0 -16px;padding:0 28px 0 16px;position:relative' : ''}"><span style="color:#8a8378;width:32px;text-align:right;flex:none">${n}</span><span style="white-space:pre">${l || ' '}</span>${hi ? '<div class="pin" style="right:-22px;top:-4px">1</div>' : ''}</div>`).join('')}
      </div>
      <div class="leg" style="padding-left:0;grid-template-columns:1fr">${t.memPins.map((x, i) => `<span><b>${i + 1}</b>${x}</span>`).join('')}</div></body></html>`;
    await p.setViewportSize({ width: 1320, height: 200 }); await p.setContent(mem); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/memoire-${lang}.png`, fullPage: true });
  }
  await b.close();
})();
