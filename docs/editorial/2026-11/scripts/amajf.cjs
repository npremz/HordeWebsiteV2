// A-maj figure: the designed Loma site (top) vs six generations of the same brief (3 x 2 grid). Language-neutral labels.
const { chromium } = require('playwright-core'); const fs = require('fs');
const S = __dirname + '/amaj', OUT = __dirname + '/amajfig'; fs.mkdirSync(OUT, { recursive: true });
const FRAME = '#f4efe6', INK = '#111', LIME = '#d4ff3a';
const T = [['lovable', 'LOVABLE'], ['framer', 'FRAMER AI'], ['wix', 'WIX AI'], ['bolt', 'BOLT'], ['v0', 'V0'], ['figma', 'FIGMA MAKE']];
const badge = (n, x, y) => `<div class="b" style="left:${x}px;top:${y}px">${n}</div>`;
const css = `*{box-sizing:border-box;margin:0}body{background:${FRAME};font-family:'DejaVu Sans',sans-serif}
.wrap{padding:36px;display:inline-block;width:1472px}.shot{position:relative;box-shadow:0 0 0 1px rgba(0,0,0,.15);overflow:hidden}.shot img{display:block;width:100%}
.tag{display:inline-block;margin-bottom:10px;background:${INK};color:${FRAME};font:600 15px/1 'DejaVu Sans Mono',monospace;padding:7px 12px;border-radius:999px;letter-spacing:.04em}
.tag.h{background:${LIME};color:${INK};border:2px solid ${INK}}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:34px}
.b{position:absolute;width:46px;height:46px;border-radius:50%;background:${LIME};border:3px solid ${INK};font:700 22px/40px 'DejaVu Sans Mono',monospace;text-align:center;color:${INK}}`;
const html = `<div class="wrap"><span class="tag h">LOMA × HORDE</span><div class="shot"><img src="file://${S}/horde-desk-fold.png">
${badge(1, 560, 150)}${badge(2, 1100, 640)}${badge(3, 215, 735)}</div>
<div class="grid">${T.map(([k, n]) => `<div><span class="tag">${n}</span><div class="shot"><img src="file://${S}/${k}-desk-fold.png"></div></div>`).join('')}</div></div>`;
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.25 });
  fs.writeFileSync(`${OUT}/planche.html`, `<!doctype html><meta charset=utf-8><style>${css}</style>${html}`);
  await p.goto(`file://${OUT}/planche.html`); await p.waitForTimeout(600);
  await p.locator('.wrap').screenshot({ path: `${OUT}/planche.png` }); await b.close(); console.log('ok');
})();
