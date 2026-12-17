// v0 at 320 CSS px without mobile emulation (= 1280 px at 400 % zoom): which elements overflow.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  for (const u of ['https://web-app-development-loma.vercel.app/', 'https://loma-brussels-cocktail-club.lovable.app/', 'https://loma-cocktail-bar-we-wppp.bolt.host/', 'https://casual-spot-32439448.figma.site/', 'https://hordeagence.com/fr/']) {
    const p = await b.newPage({ viewport: { width: 320, height: 640 } });
    await p.goto(u, { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const iw = document.documentElement.clientWidth; const bad = [...document.querySelectorAll('body *')].filter(e => { const cs = getComputedStyle(e); if (cs.position === 'fixed' && e.className.toString().includes('grain')) return false; const r = e.getBoundingClientRect(); return r.width && r.right > iw + 1 && cs.visibility !== 'hidden'; });
      const leaf = bad.filter(e => !bad.some(o => o !== e && e.contains(o)));
      return { sw: document.documentElement.scrollWidth, cw: iw, overflowX: getComputedStyle(document.body).overflowX + '/' + getComputedStyle(document.documentElement).overflowX, leaf: leaf.slice(0, 6).map(e => e.tagName + ' "' + e.textContent.trim().slice(0, 25) + '" ' + Math.round(e.getBoundingClientRect().right)) }; });
    console.log(u, JSON.stringify(r));
    if (u.includes('vercel')) await p.screenshot({ path: 'c2/v0-320-desk.png' });
    await p.close();
  }
  await b.close();
})();
