// Relevé daté des prix publics (agences belges, domaine .be, hébergement, Shopify, Mollie), GET uniquement.
// Usage: node a2releve.cjs  -> out/<name>.txt (+ .png), lignes contenant € / EUR / $ dans out/summary.txt
const { chromium } = require('playwright-core');
const fs = require('fs');
const EXE = fs.readFileSync(__dirname + '/chpath', 'utf8').trim();
const PAGES = {
  trouvee: 'https://trouvee.be/fr/services/creation-site-web/',
  trouvee_shop: 'https://trouvee.be/fr/services/boutique-en-ligne/',
  trinity: 'https://trinityagence.com/formules-et-tarifs/',
  webbruxelles: 'https://www.web-bruxelles.be/prix-tarifs',
  aurone: 'https://www.aurone.com/agence-web-bruxelles/',
  inperio: 'https://www.inperiodigital.com/fr/marketing-digital/creation-site-web-bruxelles',
  troisvirgules: 'https://troisvirgules.be/website',
  pointbarre: 'https://pointbarre.be/',
  weaselpixel: 'https://www.weaselpixel.com/tarifs-site-internet-en-hainaut-et-namur.html',
  ovh_be: 'https://www.ovhcloud.com/fr/domains/tld/be/',
  combell_be: 'https://www.combell.com/fr/noms-de-domaine/be-enregistrement-nom-de-domaine-en-belgique',
  onecom_be: 'https://www.one.com/fr-be/domaines/be/',
  ovh_host: 'https://www.ovhcloud.com/fr-be/web-hosting/personal-offer/',
  combell_host: 'https://www.combell.com/fr/hebergement-web',
  infomaniak_host: 'https://www.infomaniak.com/fr/hebergement/web-et-mail/hebergement-web',
  shopify: 'https://www.shopify.com/be-fr/tarifs',
  mollie: 'https://www.mollie.com/be-fr/pricing',
};
(async () => {
  fs.mkdirSync(__dirname + '/out', { recursive: true });
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ locale: 'fr-BE', timezoneId: 'Europe/Brussels', viewport: { width: 1440, height: 1000 } });
  await ctx.route('**/*', r => r.request().method() !== 'GET' ? r.abort() : r.continue());
  const sum = [];
  const only = process.argv.slice(2);
  for (const [k, u] of Object.entries(PAGES)) {
    if (only.length && !only.includes(k)) continue;
    const p = await ctx.newPage();
    try {
      const r = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await p.waitForTimeout(6000);
      const t = await p.evaluate(() => document.body.innerText);
      fs.writeFileSync(`${__dirname}/out/${k}.txt`, p.url() + '\n' + t);
      await p.screenshot({ path: `${__dirname}/out/${k}.png`, fullPage: false });
      const lines = t.split('\n').map(s => s.trim()).filter(s => /€|EUR|\$/.test(s) && s.length < 220);
      sum.push(`## ${k} ${r && r.status()} ${p.url()}\n` + [...new Set(lines)].slice(0, 40).join('\n'));
      console.log(k, r && r.status(), t.length);
    } catch (e) { sum.push(`## ${k} ERR ${e.message.slice(0, 100)}`); console.log(k, 'ERR', e.message.slice(0, 100)); }
    await p.close();
  }
  fs.writeFileSync(__dirname + '/out/summary' + (only.length ? '-' + only.join('-') : '') + '.txt', `Relevé ${new Date().toISOString()}\n\n` + sum.join('\n\n'));
  await b.close();
})();
