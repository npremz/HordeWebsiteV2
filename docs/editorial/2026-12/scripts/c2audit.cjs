// C2 accessibility audit (read-only): axe WCAG 2.2 A/AA, keyboard walk with focus visibility, form labels,
// reflow at 320 px, reduced motion, lang. Non-GET requests are aborted so nothing is ever submitted.
const { chromium } = require('playwright-core'); const fs = require('fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const SITES = {
  lovable: 'https://loma-brussels-cocktail-club.lovable.app/',
  bolt: 'https://loma-cocktail-bar-we-wppp.bolt.host/',
  v0: 'https://web-app-development-loma.vercel.app/',
  figma: 'https://casual-spot-32439448.figma.site/',
  horde: 'https://hordeagence.com/fr/',
};
const only = process.argv[2]; const out = {};
async function ctx(b, vp, extra = {}) {
  const c = await b.newContext({ viewport: vp, locale: 'fr-BE', ...extra });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  return c;
}
async function settle(p) { for (let y = 0; y < 20000; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(40); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500); }
(async () => {
  fs.mkdirSync('c2', { recursive: true });
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const [k, url] of Object.entries(SITES)) {
    if (only && only !== k) continue;
    const r = out[k] = { url };
    try {
      // desktop: axe + keyboard walk
      let c = await ctx(b, { width: 1440, height: 900 }); let p = await c.newPage();
      await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await settle(p);
      await p.addScriptTag({ content: AXE });
      const ax = await p.evaluate(async () => { const res = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
        return res.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length })); });
      r.axe = ax; r.axeNodes = ax.reduce((s, v) => s + v.n, 0);
      r.lang = await p.evaluate(() => document.documentElement.lang);
      r.skipLink = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].slice(0, 3).some(a => /contenu|content|skip|main/i.test(a.textContent)));
      r.focusables = await p.evaluate(() => document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])').length);
      // keyboard walk
      await p.evaluate(() => { document.activeElement && document.activeElement.blur(); scrollTo(0, 0); });
      const steps = [];
      for (let i = 0; i < 60; i++) {
        await p.keyboard.press('Tab'); await p.waitForTimeout(60);
        const s = await p.evaluate(() => {
          const el = document.activeElement; if (!el || el === document.body) return null;
          const cs = getComputedStyle(el);
          const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none');
          const rc = el.getBoundingClientRect();
          const name = (el.getAttribute('aria-label') || el.innerText || el.value || el.getAttribute('title') || el.getAttribute('alt') || (el.labels && el.labels[0] && el.labels[0].innerText) || '').trim().replace(/\s+/g, ' ').slice(0, 40);
          const vis = rc.width > 0 && rc.height > 0 && rc.bottom > 0 && rc.top < innerHeight && cs.visibility !== 'hidden' && cs.opacity !== '0';
          return { tag: el.tagName.toLowerCase(), type: el.type || '', name, ring, vis, focusVisible: el.matches(':focus-visible') };
        });
        if (!s) { steps.push({ tag: 'body' }); continue; }
        steps.push(s);
      }
      r.walk = steps;
      r.walkStats = { steps: steps.length, noRing: steps.filter(s => s.tag !== 'body' && !s.ring).length, hidden: steps.filter(s => s.tag !== 'body' && !s.vis).length, noName: steps.filter(s => s.tag !== 'body' && !s.name).length };
      await p.screenshot({ path: `c2/${k}-desk.png` });
      await c.close();
      // forms on every same-site page linked (reservation etc.): labels
      c = await ctx(b, { width: 1440, height: 900 }); p = await c.newPage();
      await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await settle(p);
      r.forms = await p.evaluate(() => [...document.querySelectorAll('input:not([type=hidden]),select,textarea')].map(i => ({
        type: i.type, labelled: !!((i.labels && i.labels.length) || i.getAttribute('aria-label') || i.getAttribute('aria-labelledby')), placeholderOnly: !(i.labels && i.labels.length) && !i.getAttribute('aria-label') && !!i.placeholder,
        autocomplete: i.getAttribute('autocomplete') || '', required: i.required })));
      await c.close();
      // mobile 320 reflow + menu by keyboard
      c = await ctx(b, { width: 320, height: 700 }, { isMobile: true, hasTouch: true }); p = await c.newPage();
      await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await settle(p);
      r.reflow320 = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
      r.smallTargets = await p.evaluate(() => [...document.querySelectorAll('a[href],button')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.width < 24 || b.height < 24) && getComputedStyle(e).display !== 'inline'; }).length);
      await p.screenshot({ path: `c2/${k}-320.png` });
      await c.close();
      // reduced motion
      c = await ctx(b, { width: 1440, height: 900 }, { reducedMotion: 'reduce' }); p = await c.newPage();
      await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await p.waitForTimeout(1500);
      r.anims = await p.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
      r.respectsRM = await p.evaluate(() => [...document.styleSheets].some(s => { try { return [...s.cssRules].some(x => x.media && /prefers-reduced-motion/.test(x.media.mediaText)); } catch { return false; } }));
      await c.close();
    } catch (e) { r.error = String(e).slice(0, 200); }
    console.log(k, JSON.stringify({ axeNodes: r.axeNodes, axe: r.axe, lang: r.lang, skip: r.skipLink, walk: r.walkStats, forms: r.forms && r.forms.length, unlabelled: r.forms && r.forms.filter(f => !f.labelled).length, reflow: r.reflow320, small: r.smallTargets, anims: r.anims, rm: r.respectsRM, err: r.error }));
  }
  const f = 'c2/audit.json'; const prev = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : {}; fs.writeFileSync(f, JSON.stringify({ ...prev, ...out }, null, 1));
  await b.close();
})();
