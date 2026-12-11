// D3 cover SVG: four stacked plates (foundations, tokens, components, rules); top plate holds UI pieces (button, badge, row); a "> claude" chip reads it. Render PNG + square check.
const { chromium } = require('playwright-core'); const fs = require('fs');
const plate = (x, y, fill) => `<rect x='${x + 16}' y='${y + 16}' width='560' height='300' fill='#b3a6e6'/><rect x='${x}' y='${y}' width='560' height='300' fill='${fill}' stroke='#121212' stroke-width='6'/>`;
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1536' height='1024' viewBox='0 0 1536 1024'>
<rect width='1536' height='1024' fill='#f0e9df'/>
${plate(560, 560, '#f7f3ea')}${plate(520, 470, '#f7f3ea')}${plate(480, 380, '#f7f3ea')}
<rect x='456' y='306' width='560' height='300' fill='#2436d4'/>
<rect x='440' y='290' width='560' height='300' fill='#f7f3ea' stroke='#121212' stroke-width='6'/>
<rect x='486' y='336' width='60' height='60' fill='#121212'/><rect x='558' y='336' width='60' height='60' fill='#2436d4'/><rect x='630' y='336' width='60' height='60' fill='#d4f73a' stroke='#121212' stroke-width='4'/><rect x='702' y='336' width='60' height='60' fill='#b3a6e6' stroke='#121212' stroke-width='4'/>
<rect x='486' y='430' width='190' height='60' fill='#121212'/><rect x='508' y='454' width='120' height='12' fill='#f7f3ea'/>
<rect x='696' y='430' width='190' height='60' fill='none' stroke='#121212' stroke-width='5'/><rect x='718' y='454' width='110' height='12' fill='#121212'/>
<rect x='486' y='516' width='466' height='6' fill='#121212'/><rect x='486' y='540' width='140' height='14' fill='#121212'/><rect x='820' y='534' width='132' height='28' fill='#d4f73a' stroke='#121212' stroke-width='4'/>
<rect x='922' y='142' width='300' height='96' fill='#b3a6e6'/><rect x='910' y='130' width='300' height='96' fill='#121212'/>
<text x='938' y='192' font-family='DejaVu Sans Mono,monospace' font-weight='700' font-size='38' fill='#d4f73a'>&gt; claude</text>
<path d='M960 226 L960 284' fill='none' stroke='#2436d4' stroke-width='8' stroke-linecap='round'/>
</svg>`;
fs.mkdirSync('d3', { recursive: true }); fs.writeFileSync('d3/cover.svg', svg);
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1536, height: 1024 } });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: 'd3/featuredImage.png' });
  await p.screenshot({ path: 'd3/square.png', clip: { x: 256, y: 0, width: 1024, height: 1024 } });
  await b.close();
})();
