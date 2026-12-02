// A-maj: same Loma brief, six generators + the designed Loma site. Read-only (non-GET aborted).
const { chromium } = require('playwright-core'); const fs = require('fs');
const OUT = __dirname + '/amaj'; fs.mkdirSync(OUT, { recursive: true });
const S = {
  horde: 'https://loma.hordeagence.com/',
  lovable: 'https://loma-brussels-cocktail-club.lovable.app/',
  framer: 'https://biggest-trust-162472.framer.app/',
  wix: 'https://nico77305.wixsite.com/loma',
  bolt: 'https://loma-cocktail-bar-we-wppp.bolt.host/',
  v0: 'https://web-app-development-loma.vercel.app/',
  figma: 'https://casual-spot-32439448.figma.site/',
};
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const res = {};
  for (const [k, u] of Object.entries(S)) {
    for (const [d, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
      const c = await b.newContext({ viewport: vp, isMobile: d === 'mob', hasTouch: d === 'mob', deviceScaleFactor: d === 'mob' ? 2 : 1, locale: 'fr-BE' });
      await c.route('**/*', r => ['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort());
      const p = await c.newPage();
      try { await p.goto(u, { waitUntil: 'networkidle', timeout: 60000 }); } catch (e) { console.log(k, d, 'goto', e.message.slice(0, 80)); }
      await p.waitForTimeout(3000);
      await p.screenshot({ path: `${OUT}/${k}-${d}-fold.png` });
      if (d === 'desk') {
        for (let y = 0; y < 14000; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(120); }
        await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
        res[k] = await p.evaluate(() => {
          const h1 = document.querySelector('h1'); const cs = h1 ? getComputedStyle(h1) : null;
          const t = document.body.innerText.replace(/\s+/g, ' ');
          const pick = re => [...new Set((t.match(re) || []).map(s => s.trim()))].slice(0, 6);
          return {
            lang: document.documentElement.lang, title: document.title,
            h1: h1 ? h1.innerText.replace(/\s+/g, ' ').slice(0, 80) : null,
            h1font: cs ? cs.fontFamily.split(',')[0] + ' ' + cs.fontWeight : null,
            bg: getComputedStyle(document.body).backgroundColor,
            h2: [...document.querySelectorAll('h2')].map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 50)),
            imgs: document.images.length, words: t.split(' ').length,
            phone: pick(/\+32[\d\s().-]{7,16}|0\d{1,2}[ .]\d{2,3}[ .]\d{2}[ .]\d{2}/g),
            address: pick(/\d{1,3},? ?(rue|chauss[ée]e|place|avenue|boulevard|rue du|rue de)[^,.\d]{3,40}|(rue|chauss[ée]e|place|avenue) [A-ZÉa-zé' -]{3,30} \d{1,3}/gi),
            hours: pick(/\b\d{1,2}[:hH]\d{0,2} ?(–|-|>|à) ?\d{1,2}[:hH]\d{0,2}/g),
            prices: pick(/\d{1,3}(?:[,.]\d{1,2})? ?€|€ ?\d{1,3}/g),
            jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent.slice(0, 300)),
            og: !!document.querySelector('meta[property="og:image"]'),
          };
        });
        fs.writeFileSync(`${OUT}/${k}-text.txt`, await p.evaluate(() => document.body.innerText));
      }
      await c.close();
    }
    console.log(k, JSON.stringify(res[k]));
  }
  fs.writeFileSync(`${OUT}/amaj.json`, JSON.stringify(res, null, 1));
  await b.close();
})();
