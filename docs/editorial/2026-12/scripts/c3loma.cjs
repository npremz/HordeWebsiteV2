// C3 : animations au défilement des 4 apps Loma (même brief). GET uniquement.
// Pour chaque app, avec et sans prefers-reduced-motion :
//  - capture pleine page SANS défiler (ce que voit un outil de capture / un aperçu) ;
//  - éléments de contenu invisibles au chargement hors du premier écran (opacity < 0.05 ou visibility hidden) ;
//  - animations CSS/Web en cours, règles @media (prefers-reduced-motion) présentes dans les CSS ;
//  - après défilement complet : combien d'éléments restent invisibles.
const { chromium } = require('playwright-core'); const fs = require('fs');
const APPS = {
  lovable: 'https://loma-brussels-cocktail-club.lovable.app/',
  bolt: 'https://loma-cocktail-bar-we-wppp.bolt.host/',
  v0: 'https://web-app-development-loma.vercel.app/',
  figma: 'https://casual-spot-32439448.figma.site/',
};
const only = process.argv[2];
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const out = {};
  fs.mkdirSync('c3/loma', { recursive: true });
  for (const [name, url] of Object.entries(APPS)) {
    if (only && only !== name) continue;
    out[name] = {};
    for (const rm of ['no-preference', 'reduce']) {
      const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: rm });
      await c.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()));
      const p = await c.newPage();
      await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
      await p.waitForTimeout(2500);
      const probe = () => p.evaluate(() => {
        const vh = innerHeight; const els = [...document.querySelectorAll('h1,h2,h3,p,li,img,button,a,figure,article,section > div')];
        let below = 0, hidden = 0, offset = 0; const samples = [];
        for (const e of els) {
          const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
          const top = r.top + scrollY; if (top < vh) continue; below++;
          let a = e, op = 1, vis = true;
          while (a && a !== document.body) { const cs = getComputedStyle(a); op *= parseFloat(cs.opacity); if (cs.visibility === 'hidden') vis = false; a = a.parentElement; }
          if (op < 0.05 || !vis) { hidden++; if (samples.length < 4) samples.push((e.innerText || e.alt || e.tagName).trim().slice(0, 40)); }
          const tr = getComputedStyle(e).transform; if (tr && tr !== 'none' && /matrix\(1, 0, 0, 1, 0, (\d{2,})/.test(tr)) offset++;
        }
        let rmRules = 0;
        for (const s of document.styleSheets) { try { for (const r of s.cssRules) if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) rmRules++; } catch (e) {} }
        return { below, hidden, offset, samples, running: document.getAnimations().length, rmRules, height: document.documentElement.scrollHeight };
      });
      const atLoad = await probe();
      if (rm === 'no-preference') await p.screenshot({ path: `c3/loma/${name}-fullpage-noscroll.png`, fullPage: true });
      // défilement lent jusqu'en bas puis retour en haut
      const H = atLoad.height;
      for (let y = 0; y <= H; y += 300) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
      await p.waitForTimeout(1200);
      const anims = await p.evaluate(() => document.getAnimations().length);
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600);
      const after = await probe();
      if (rm === 'no-preference') await p.screenshot({ path: `c3/loma/${name}-fullpage-scrolled.png`, fullPage: true });
      out[name][rm] = { atLoad, afterScroll: { hidden: after.hidden, samples: after.samples }, animsDuringScroll: anims };
      console.log(name, rm, JSON.stringify(out[name][rm]));
      await c.close();
    }
  }
  fs.writeFileSync('c3/loma/scroll.json', JSON.stringify(out, null, 1));
  await b.close();
})();
