// A6 live audit of the four generated Loma apps (GET only; every non-GET request is aborted, nothing is created).
const { chromium } = require('playwright-core'); const fs = require('fs');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const OUT = __dirname + '/a6'; fs.mkdirSync(OUT, { recursive: true });
const SITES = {
  lovable: 'https://loma-brussels-cocktail-club.lovable.app',
  bolt: 'https://loma-cocktail-bar-we-wppp.bolt.host',
  v0: 'https://web-app-development-loma.vercel.app',
  figma: 'https://casual-spot-32439448.figma.site',
};
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const res = {};
  for (const [name, BASE] of Object.entries(SITES)) {
    for (const [dev, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
      const c = await b.newContext({ viewport: vp, isMobile: dev === 'mob', hasTouch: dev === 'mob', locale: 'fr-BE' });
      let blocked = [];
      await c.route('**/*', r => ['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.continue() : (blocked.push(r.request().method() + ' ' + new URL(r.request().url()).host), r.abort()));
      const p = await c.newPage(); const hosts = new Set(); let n = 0, bytes = 0;
      p.on('response', async r => { n++; hosts.add(new URL(r.url()).host); const l = Number(r.headers()['content-length'] || 0); bytes += l; });
      await p.addInitScript(() => { window.__lcp = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true }); window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true }); });
      const t0 = Date.now(); let raw = '';
      try { const resp = await p.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 45000 }); raw = await resp.text(); } catch (e) { res[`${name} ${dev}`] = 'ERR ' + e.message.slice(0, 100); await c.close(); continue; }
      const loadMs = Date.now() - t0;
      await p.waitForTimeout(1500);
      await p.screenshot({ path: `${OUT}/${name}-${dev}-fold.png` });
      for (let y = 0; y < 14000; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(70); }
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
      await p.addScriptTag({ content: AXE });
      const axe = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map(v => `${v.id}(${v.impact})x${v.nodes.length}`));
      const info = await p.evaluate(() => {
        const txt = document.body.innerText;
        return {
          title: document.title, desc: document.querySelector('meta[name=description]')?.content?.slice(0, 120), lang: document.documentElement.lang,
          h1: [...document.querySelectorAll('h1')].map(h => h.innerText.replace(/\s+/g, ' ').slice(0, 50)), h2n: document.querySelectorAll('h2').length,
          og: !!document.querySelector('meta[property="og:image"]'), jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent.slice(0, 400)),
          lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3), hscroll: document.documentElement.scrollWidth > innerWidth,
          forms: [...document.querySelectorAll('form')].map(f => [...f.querySelectorAll('input,select,textarea')].map(i => i.name || i.id || i.type).join(',')),
          links: [...new Set([...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !h.startsWith('http') || h.includes(location.host)))].slice(0, 30),
          phones: txt.match(/\+32[\d\s./]{6,}|0\d{1,2}[\s./]\d{2,3}[\s./]\d{2}[\s./]\d{2}/g), streets: txt.match(/(\d+,?\s*)?(rue|avenue|chaussée|place)\s+[^\n—,]{3,40}/gi),
          hours: (txt.match(/\d{1,2}\s?[h:]\s?\d{0,2}\s?[>–—-]+\s?\d{1,2}\s?[h:]?\d{0,2}/gi) || []).slice(0, 4), privacy: /confidentialit|privacy|RGPD|GDPR|données personnelles/i.test(txt),
          badge: [...document.querySelectorAll('a,div,button')].filter(e => /made in (bolt|framer)|edit with lovable|built with|figma/i.test(e.innerText || e.getAttribute('aria-label') || '') && e.getBoundingClientRect().width < 400 && e.getBoundingClientRect().height < 120).map(e => (e.innerText || '').trim().slice(0, 30)).slice(0, 3),
          imgs: document.querySelectorAll('img').length, imgNoAlt: [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length,
          words: txt.split(/\s+/).length,
        };
      });
      res[`${name} ${dev}`] = { ...info, loadMs, requests: n, kb: Math.round(bytes / 1024), hosts: [...hosts], blockedNonGet: blocked.slice(0, 5), axe, ssrMenu: dev === 'desk' ? /DISCOVER|SELECTION/i.test(raw) && raw.length > 5000 : undefined, ssrBytes: dev === 'desk' ? raw.length : undefined };
      await p.screenshot({ path: `${OUT}/${name}-${dev}-full.png`, fullPage: true });
      // secondary routes
      if (dev === 'desk') {
        for (const path of ['/admin', '/reservation', '/sitemap.xml', '/robots.txt']) {
          const r = await c.request.get(BASE + path).catch(() => null);
          res[`${name} ${path}`] = r ? r.status() + ' ' + (await r.text()).replace(/\s+/g, ' ').slice(0, 100) : 'ERR';
        }
        const h = await c.request.get(BASE + '/');
        res[`${name} headers`] = ['strict-transport-security', 'content-security-policy', 'x-frame-options', 'x-content-type-options'].map(k => `${k}:${h.headers()[k] ? 'yes' : '-'}`).join(' ');
      }
      await c.close();
    }
  }
  fs.writeFileSync(OUT + '/a6.json', JSON.stringify(res, null, 1));
  for (const [k, v] of Object.entries(res)) console.log(k, typeof v === 'string' ? v : JSON.stringify(v));
  await b.close();
})();
