// C3 cover SVG : à gauche une carte ivoire avec une courbe d'accélération (ease-out) en cobalt et la position d'un point
// à intervalles réguliers (rapproché à la fin = décélération) ; à droite un globe filaire avec une orbite en pointillés et
// des étoiles, et une touche « pause » vert acide posée sur l'orbite. Rendu PNG + contrôle du recadrage carré.
const { chromium } = require('playwright-core'); const fs = require('fs');
// ease-out cubic-bezier(.2,.7,.2,1) sampled for dots
const bez = (t, a, b) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
const dots = []; for (let i = 0; i <= 8; i++) { const t = i / 8; dots.push([300 + bez(t, 0.2, 0.2) * 380, 760 - bez(t, 0.7, 1) * 380]); }
const stars = [[-60, 0.3], [-20, 0.25], [20, 0.25], [60, 0.3], [100, 0.4], [-100, 0.4]].map(([deg]) => { const r = (deg - 90) * Math.PI / 180; return [1005 + Math.cos(r) * 245, 600 + Math.sin(r) * 245 * 0.42]; });
const star = (x, y, s = 16) => `<path d='M${x} ${y - s} L${x + s * 0.28} ${y - s * 0.28} L${x + s} ${y} L${x + s * 0.28} ${y + s * 0.28} L${x} ${y + s} L${x - s * 0.28} ${y + s * 0.28} L${x - s} ${y} L${x - s * 0.28} ${y - s * 0.28} Z' fill='#121212'/>`;
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1536' height='1024' viewBox='0 0 1536 1024'>
<rect width='1536' height='1024' fill='#f0e9df'/>
<!-- easing card -->
<g transform='translate(26 0)'>
<rect x='274' y='344' width='460' height='460' fill='#b3a6e6'/>
<rect x='258' y='328' width='460' height='460' fill='#f7f3ea' stroke='#121212' stroke-width='6'/>
${[1, 2, 3].map((i) => `<line x1='${300 + i * 95}' y1='370' x2='${300 + i * 95}' y2='760' stroke='#121212' stroke-width='1.5' opacity='.25'/><line x1='300' y1='${760 - i * 95}' x2='680' y2='${760 - i * 95}' stroke='#121212' stroke-width='1.5' opacity='.25'/>`).join('')}
<path d='M300 760 L300 370 M300 760 L690 760' stroke='#121212' stroke-width='5' fill='none'/>
<path d='M300 760 C376 494 376 380 680 380' stroke='#2436d4' stroke-width='9' fill='none' stroke-linecap='round'/>
${dots.map(([x, y], i) => `<circle cx='${x.toFixed(1)}' cy='${y.toFixed(1)}' r='${i === 8 ? 17 : 9}' fill='${i === 8 ? '#d4f73a' : '#121212'}' stroke='#121212' stroke-width='${i === 8 ? 5 : 0}'/>`).join('')}
</g>
<!-- globe -->
<circle cx='1005' cy='600' r='200' fill='#f7f3ea' stroke='#121212' stroke-width='6'/>
<ellipse cx='1005' cy='600' rx='200' ry='70' fill='none' stroke='#121212' stroke-width='3'/>
<ellipse cx='1005' cy='600' rx='80' ry='200' fill='none' stroke='#121212' stroke-width='3'/>
<line x1='805' y1='600' x2='1205' y2='600' stroke='#121212' stroke-width='3'/>
<ellipse cx='1005' cy='600' rx='245' ry='104' fill='none' stroke='#2436d4' stroke-width='6' stroke-dasharray='2 16' stroke-linecap='round'/>
${stars.map(([x, y]) => star(x, y)).join('')}
<!-- pause key on the orbit -->
<rect x='1112' y='196' width='150' height='130' rx='10' fill='#121212'/>
<rect x='1100' y='184' width='150' height='130' rx='10' fill='#d4f73a' stroke='#121212' stroke-width='6'/>
<rect x='1145' y='219' width='18' height='60' fill='#121212'/><rect x='1187' y='219' width='18' height='60' fill='#121212'/>
</svg>`;
(async () => {
  fs.mkdirSync('c3', { recursive: true }); fs.writeFileSync('c3/cover.svg', svg);
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1536, height: 1024 } });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: 'c3/featuredImage.png' });
  await p.screenshot({ path: 'c3/cover-square.png', clip: { x: 256, y: 0, width: 1024, height: 1024 } });
  await b.close();
})();
