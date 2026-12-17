// C2 figure sources: before/after crops of 3 generated components, fixes injected in the browser only (apps untouched).
const { chromium } = require('playwright-core'); const fs = require('fs');
const FIX_RING = '*:focus-visible{outline:2px solid #241608 !important;outline-offset:3px !important;box-shadow:0 0 0 5px #E5DDD2 !important}';
const CASES = [
  { k: 'lovable-email', url: 'https://loma-brussels-cocktail-club.lovable.app/', vp: { width: 1440, height: 900 }, sel: 'input[type=email]', fix: FIX_RING },
  { k: 'bolt-card', url: 'https://loma-cocktail-bar-we-wppp.bolt.host/', vp: { width: 1440, height: 900 }, sel: 'button:has-text("BRUSSELS NIGHT")', fix: FIX_RING },
  { k: 'v0-carte', url: 'https://web-app-development-loma.vercel.app/', vp: { width: 320, height: 640 }, sel: '[aria-controls="menu-panel-2"]', fix: '[aria-controls^="menu-panel"]{grid-template-columns:2rem minmax(0,1fr) auto 1.5rem !important} [aria-controls^="menu-panel"] > span:nth-child(2){font-size:clamp(1.6rem,8.5vw,5.5rem) !important}' },
];
(async () => {
  fs.mkdirSync('c2/ba', { recursive: true });
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const c of CASES.filter(c => !process.argv[2] || c.k === process.argv[2])) for (const phase of ['avant', 'apres']) {
    const ctx = await b.newContext({ viewport: c.vp, isMobile: !!c.mobile, hasTouch: !!c.mobile, deviceScaleFactor: 2 });
    await ctx.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
    const p = await ctx.newPage(); await p.goto(c.url, { waitUntil: 'networkidle' });
    await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' + (phase === 'apres' ? c.fix : '') });
    const el = p.locator(c.sel).first();
    let clip;
    if (c.k === 'v0-carte') {
      await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(600);
      const sw = await p.evaluate(() => document.documentElement.scrollWidth); console.log(c.k, phase, 'scrollWidth', sw);
      const bx = await el.boundingBox(); clip = { x: 0, y: bx.y - 12, width: 320, height: bx.height * 3 + 24 };
    } else {
      // reach it with the keyboard so :focus-visible applies
      await p.evaluate(() => { scrollTo(0, 0); document.activeElement && document.activeElement.blur(); });
      for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); if (await el.evaluate(e => e === document.activeElement)) break; }
      await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(600);
      const bx = await el.boundingBox(); const pad = 36;
      clip = { x: Math.max(0, bx.x - pad), y: bx.y - pad, width: Math.min(c.vp.width - Math.max(0, bx.x - pad), Math.min(bx.width + 2 * pad, 760)), height: bx.height + 2 * pad };
      console.log(c.k, phase, 'focused', await el.evaluate(e => e === document.activeElement));
    }
    await p.screenshot({ path: `c2/ba/${c.k}-${phase}.png`, clip });
    await ctx.close();
  }
  await b.close();
})();
