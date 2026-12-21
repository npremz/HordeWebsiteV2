// Lighthouse mobile (réglages PageSpeed) sur une liste d'URL.
// Usage : node lh.mjs <base> <out.json> [--cpu=N] [--desktop] /fr/ /en/ ...
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'fs';

const args = process.argv.slice(2);
const base = args.shift();
const out = args.shift();
const cpu = Number((args.find((a) => a.startsWith('--cpu=')) || '--cpu=4').split('=')[1]);
const desktop = args.includes('--desktop');
const paths = args.filter((a) => !a.startsWith('--'));
const chromePath = fs.readFileSync(new URL('./chromium.path', import.meta.url), 'utf8').trim();

const results = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox'] });
for (const p of paths) {
  const flags = { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] };
  const config = {
    extends: 'lighthouse:default',
    settings: desktop
      ? { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } }
      : { throttling: { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: cpu, requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675 } },
  };
  try {
    const r = await lighthouse(base + p, flags, config);
    const lhr = r.lhr;
    const a = lhr.audits;
    const failing = Object.values(a)
      .filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'notApplicable' && x.scoreDisplayMode !== 'manual')
      .map((x) => `${x.id}(${x.score}${x.displayValue ? ' ' + x.displayValue : ''})`);
    results[p] = {
      scores: Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)])),
      fcp: a['first-contentful-paint'].numericValue, lcp: a['largest-contentful-paint'].numericValue,
      tbt: a['total-blocking-time'].numericValue, cls: a['cumulative-layout-shift'].numericValue, si: a['speed-index'].numericValue,
      bytes: a['total-byte-weight'].numericValue, dom: a['dom-size']?.numericValue, bootup: a['bootup-time']?.numericValue,
      mainthread: a['mainthread-work-breakdown']?.numericValue, lcpEl: a['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0, 160),
      bench: lhr.environment.benchmarkIndex, failing,
    };
    const s = results[p];
    console.log(p, JSON.stringify(s.scores), `FCP ${Math.round(s.fcp)} LCP ${Math.round(s.lcp)} TBT ${Math.round(s.tbt)} CLS ${s.cls.toFixed(3)} SI ${Math.round(s.si)} KB ${Math.round(s.bytes / 1024)} DOM ${s.dom} bench ${s.bench}`);
    fs.writeFileSync(out, JSON.stringify(results, null, 1));
    if (process.env.LH_SAVE) fs.writeFileSync(`${process.env.LH_SAVE}/${p.replace(/\//g, '_')}.json`, JSON.stringify(lhr));
  } catch (e) {
    console.log(p, 'ERROR', String(e).slice(0, 200));
  }
}
await chrome.kill();
