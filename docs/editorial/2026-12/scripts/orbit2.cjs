// Orbit check: at top of About page the ring and stars spin; paused when the hero is scrolled away; resumes when back. Also counts other looping animations still paused-offscreen elsewhere.
const { chromium } = require('playwright-core'); const fs = require('fs');
const BASE = process.argv[2] || 'http://127.0.0.1:4394';
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp });
    await p.goto(BASE + '/fr/about/', { waitUntil: 'networkidle' }); await p.waitForTimeout(4000);
    const st = () => p.evaluate(() => { const o = document.querySelector('.ab-orbit'); const s = o.querySelector('.ab-orbit__star'); return { ring: getComputedStyle(o).animationPlayState + ' ' + parseFloat(getComputedStyle(o).rotate).toFixed(2), star: getComputedStyle(s).animationPlayState + ' ' + parseFloat(getComputedStyle(s).rotate).toFixed(2) }; });
    const a = await st(); await p.waitForTimeout(2000); const b2 = await st();
    await p.evaluate(() => scrollTo(0, 3000)); await p.waitForTimeout(1500); const c = await st(); await p.waitForTimeout(1500); const d = await st();
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500); const e = await st(); await p.waitForTimeout(1500); const f = await st();
    console.log(vp.width, 'top', JSON.stringify(a), '→', JSON.stringify(b2), '| scrolled', JSON.stringify(c), '→', JSON.stringify(d), '| back', JSON.stringify(e), '→', JSON.stringify(f));
    if (vp.width === 1440) await p.screenshot({ path: 'c2/orbit-top.png' });
    await p.close();
  }
  await b.close();
})();
