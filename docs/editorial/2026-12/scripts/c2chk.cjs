// Checks: Figma Make title at 320 px (clipped?), Bolt unnamed focusables.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  let p = await b.newPage({ viewport: { width: 320, height: 640 } });
  await p.goto('https://casual-spot-32439448.figma.site/', { waitUntil: 'networkidle' });
  const h = p.locator('h2', { hasText: /DISCOVER/i }).first(); await h.scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
  const bx = await h.boundingBox(); console.log('figma h2', JSON.stringify(bx));
  await p.screenshot({ path: 'c2/figma-h2-320.png', clip: { x: 0, y: Math.max(0, bx.y - 30), width: 320, height: Math.min(640, bx.height + 60) } });
  await p.close();
  p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://loma-cocktail-bar-we-wppp.bolt.host/', { waitUntil: 'networkidle' });
  console.log(await p.evaluate(() => [...document.querySelectorAll('[tabindex]:not([tabindex="-1"])')].filter(e => !['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(e.tagName)).map(e => e.outerHTML.slice(0, 300)).join('\n---\n')));
  await b.close();
})();
