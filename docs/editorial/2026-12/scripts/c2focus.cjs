// C2: focus captures per component (nav link, accordion/card button, email field) + accordion state by keyboard.
const { chromium } = require('playwright-core'); const fs = require('fs');
const SITES = {
  lovable: 'https://loma-brussels-cocktail-club.lovable.app/',
  bolt: 'https://loma-cocktail-bar-we-wppp.bolt.host/',
  v0: 'https://web-app-development-loma.vercel.app/',
  figma: 'https://casual-spot-32439448.figma.site/',
  horde: 'https://hordeagence.com/fr/',
};
const TARGETS = { nav: /^(selection|sélection|l’esprit loma|l'agence|l’agence)$/i, card: /^(\/?0?1)\b|^\(01\)/i, email: /email|mail/i };
(async () => {
  fs.mkdirSync('c2/focus', { recursive: true });
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const res = {};
  for (const [k, url] of Object.entries(SITES)) {
    if (process.argv[2] && process.argv[2] !== k) continue;
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-BE' });
    await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
    const p = await c.newPage(); await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await p.addStyleTag({ content: 'html,body{scroll-behavior:auto!important}' });
    for (let y = 0; y < 20000; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(30); }
    await p.evaluate(() => { scrollTo(0, 0); document.activeElement && document.activeElement.blur(); }); await p.waitForTimeout(400);
    const r = res[k] = {}; const done = new Set();
    for (let i = 0; i < 70 && done.size < 3; i++) {
      await p.keyboard.press('Tab'); await p.waitForTimeout(80);
      const info = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null;
        const name = (e.getAttribute('aria-label') || e.innerText || e.placeholder || (e.labels && e.labels[0] && e.labels[0].innerText) || '').trim().replace(/\s+/g, ' ');
        return { tag: e.tagName.toLowerCase(), type: e.type || '', name: name.slice(0, 60), expanded: e.getAttribute('aria-expanded'), controls: e.getAttribute('aria-controls'), role: e.getAttribute('role') }; });
      if (!info) continue;
      for (const [t, re] of Object.entries(TARGETS)) {
        if (done.has(t)) continue;
        const hit = t === 'email' ? (info.tag === 'input' && (info.type === 'email' || re.test(info.name))) : t === 'card' ? (info.tag === 'button' || info.tag === 'summary') && re.test(info.name) : info.tag === 'a' && re.test(info.name);
        if (!hit) continue;
        done.add(t);
        await p.evaluate(() => document.activeElement.scrollIntoView({ block: 'center' })); await p.waitForTimeout(500);
        const box = await p.evaluate(() => { const b = document.activeElement.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
        const pad = 40; const clip = { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: Math.min(1440 - Math.max(0, box.x - pad), box.w + 2 * pad), height: Math.min(900 - Math.max(0, box.y - pad), box.h + 2 * pad) };
        await p.screenshot({ path: `c2/focus/${k}-${t}.png`, clip });
        // unfocused reference for the same clip
        const ent = { ...info, box };
        if (t === 'card') {
          await p.keyboard.press('Enter'); await p.waitForTimeout(500);
          ent.afterEnter = await p.evaluate(() => ({ expanded: document.activeElement.getAttribute('aria-expanded'), openAttr: document.activeElement.closest('details') ? document.activeElement.closest('details').open : null, focusStillThere: document.activeElement !== document.body }));
          await p.keyboard.press('Enter'); await p.waitForTimeout(300);
        }
        r[t] = ent;
      }
    }
    console.log(k, JSON.stringify(r));
    await c.close();
  }
  fs.writeFileSync('c2/focus.json', JSON.stringify(res, null, 1));
  await b.close();
})();
