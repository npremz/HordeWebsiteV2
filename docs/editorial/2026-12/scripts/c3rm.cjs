// C3 : ce que change prefers-reduced-motion sur hordeagence (build local). Compte les animations en cours,
// l'état des boucles (globe, orbite, Arthur), et capture le premier écran avec et sans réduction.
const { chromium } = require('playwright-core'); const fs = require('fs');
const BASE = process.argv[2] || 'http://127.0.0.1:4352';
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox', '--disable-gpu'] });
  fs.mkdirSync('c3/rm', { recursive: true });
  for (const path of ['/fr/', '/fr/about/']) for (const rm of ['no-preference', 'reduce']) {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: rm }); const p = await c.newPage();
    await p.goto(BASE + path, { waitUntil: 'load' }); await p.waitForTimeout(3500);
    const r = await p.evaluate(() => {
      const a = document.getAnimations();
      const running = a.filter((x) => x.playState === 'running');
      const names = {}; running.forEach((x) => { const n = x.animationName || x.constructor.name; names[n] = (names[n] || 0) + 1; });
      const cv = [...document.querySelectorAll('canvas')].map((c) => c.className.toString().slice(0, 30) + ':' + c.width + 'x' + c.height);
      return { total: a.length, running: running.length, top: Object.entries(names).sort((x, y) => y[1] - x[1]).slice(0, 8), canvases: cv };
    });
    // rAF frames over 2 s: does anything still redraw?
    const frames = await p.evaluate(() => new Promise((res) => { let n = 0; const end = performance.now() + 2000; const f = (t) => { n++; if (t < end) requestAnimationFrame(f); else res(n); }; requestAnimationFrame(f); }));
    const name = path.replace(/\//g, '') || 'home';
    await p.screenshot({ path: `c3/rm/${name}-${rm}.png` });
    await p.waitForTimeout(1500); await p.screenshot({ path: `c3/rm/${name}-${rm}-b.png` });
    console.log(path, rm, JSON.stringify(r), 'rAF/2s', frames);
    await c.close();
  }
  await b.close();
})();
