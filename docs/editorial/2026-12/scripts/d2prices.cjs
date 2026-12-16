// Google AI plan prices as seen from Belgium (fr-BE). GET only.
const { chromium } = require('playwright-core'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const c = await b.newContext({ locale: 'fr-BE', timezoneId: 'Europe/Brussels', viewport: { width: 1440, height: 1000 },
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Safari/537.36' });
  await c.route('**/*', r => r.request().method() === 'GET' ? r.continue() : r.abort());
  const p = await c.newPage(); fs.mkdirSync('d2', { recursive: true });
  const feeds = [];
  p.on('response', r => { if (/feeds\/pricing/.test(r.url())) feeds.push(r.url()); });
  for (const u of ['https://gemini.google/be/subscriptions/?hl=fr', 'https://one.google.com/intl/fr_be/about/google-ai-plans/', 'https://antigravity.google/pricing']) {
    try { await p.goto(u, { waitUntil: 'networkidle', timeout: 60000 }); } catch (e) { console.log('ERR', u, e.message.slice(0, 80)); continue; }
    await p.waitForTimeout(2000);
    const t = await p.evaluate(() => document.body.innerText);
    const f = 'd2/' + u.replace(/https?:\/\//, '').replace(/[^a-z0-9]+/gi, '_').slice(0, 60) + '.txt'; fs.writeFileSync(f, t);
    console.log('==', u, '->', p.url(), t.length);
    console.log(t.split('\n').filter(l => /€|\$|mois|month|an\b|Pro|Ultra|Plus|Neon|Carbon|Antigravity|Jules|CLI|limite|quota|essai|TVA/i.test(l)).slice(0, 70).join('\n'));
  }
  console.log('FEEDS', [...new Set(feeds)].join('\n'));
  await b.close();
})();
