// Fluidité réelle sans carte graphique : durées d'image (rAF) et tâches longues, au repos puis
// pendant un défilement. node fps.cjs <url> [--cpu=N] [--mobile] [--gpu]
const { chromium } = require('playwright-core');
const fs = require('fs');
const exe = fs.readFileSync(__dirname + '/chromium.path', 'utf8').trim();
const args = process.argv.slice(2);
const url = args[0];
const cpu = Number((args.find((a) => a.startsWith('--cpu=')) || '--cpu=1').slice(6));
const mobile = args.includes('--mobile');
(async () => {
  const browser = await chromium.launch({ executablePath: exe, args: args.includes('--gpu') ? [] : ['--disable-gpu'] });
  const ctx = await browser.newContext(mobile ? { viewport: { width: 412, height: 823 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1.75 } : { viewport: { width: 1350, height: 940 } });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  const measure = (scroll) => page.evaluate((scroll) => new Promise((resolve) => {
    const times = []; let last = performance.now(); const start = last; const end = last + 3000; let longest = 0; let longTotal = 0;
    const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => { longest = Math.max(longest, e.duration); longTotal += e.duration; }));
    po.observe({ type: 'longtask' });
    const max = document.documentElement.scrollHeight - innerHeight;
    const tick = (now) => {
      times.push(now - last); last = now;
      if (scroll) window.scrollTo(0, Math.min(max, ((now - start) / 3000) * Math.min(max, 6000)));
      if (now < end) requestAnimationFrame(tick);
      else { po.disconnect(); times.sort((a, b) => a - b); const sum = times.reduce((a, b) => a + b, 0); resolve({ fps: +(times.length / (sum / 1000)).toFixed(1), p50: +times[times.length >> 1].toFixed(1), p95: +times[Math.floor(times.length * 0.95)].toFixed(1), max: +times[times.length - 1].toFixed(1), longest: Math.round(longest), longTotal: Math.round(longTotal) }); }
    };
    requestAnimationFrame(tick);
  }), scroll);
  const idle = await measure(false);
  const scrolling = await measure(true);
  console.log(url, `cpu${cpu}`, mobile ? 'mobile' : 'desktop', args.includes('--gpu') ? 'gpu' : 'no-gpu', '\n   repos  ', JSON.stringify(idle), '\n   défil. ', JSON.stringify(scrolling));
  await browser.close();
})();
