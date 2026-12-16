// Build D2 cover SVG: Gemini tile on an "> agy" terminal; cobalt line runs into a closed padlock (plan locked to Google tools). Render PNG + square check.
const { chromium } = require('playwright-core'); const fs = require('fs'); const si = require('simple-icons');
const gem = si.siGooglegemini;
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1536' height='1024' viewBox='0 0 1536 1024'>
<rect width='1536' height='1024' fill='#f0e9df'/><g transform='translate(60 0)'>
<rect x='362' y='322' width='520' height='400' fill='#b3a6e6'/>
<rect x='346' y='306' width='520' height='400' fill='#f7f3ea' stroke='#121212' stroke-width='6'/>
<line x1='346' y1='366' x2='866' y2='366' stroke='#121212' stroke-width='5'/>
<circle cx='764' cy='336' r='10' fill='#121212'/><circle cx='796' cy='336' r='10' fill='#121212'/><circle cx='828' cy='336' r='10' fill='#121212'/>
<text x='392' y='440' font-family='DejaVu Sans Mono,monospace' font-weight='700' font-size='44' fill='#121212'>&gt; agy</text>
<rect x='392' y='490' width='340' height='22' fill='#121212'/>
<rect x='392' y='540' width='260' height='22' fill='#2436d4'/>
<rect x='392' y='590' width='380' height='22' fill='#121212'/>
<rect x='392' y='640' width='220' height='22' fill='#2436d4'/>
<rect x='292' y='222' width='150' height='150' fill='#b3a6e6'/>
<rect x='280' y='210' width='150' height='150' fill='#f7f3ea' stroke='#121212' stroke-width='5'/>
<svg x='310' y='240' width='90' height='90' viewBox='0 0 24 24'><path d='${gem.path}' fill='#121212'/></svg>
<path d='M866 506 C 930 506, 930 506, 990 506' fill='none' stroke='#2436d4' stroke-width='8' stroke-linecap='round'/>
<circle cx='1080' cy='506' r='80' fill='#d4f73a' stroke='#121212' stroke-width='6'/>
<path d='M1054 496 V474 a26 26 0 0 1 52 0 V496' fill='none' stroke='#121212' stroke-width='12' stroke-linecap='round'/>
<rect x='1042' y='494' width='76' height='58' rx='4' fill='#121212'/>
<circle cx='1080' cy='520' r='8' fill='#d4f73a'/>
</g></svg>`;
fs.writeFileSync('d2/cover.svg', svg);
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1536, height: 1024 } });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: 'd2/featuredImage.png' });
  await p.screenshot({ path: 'd2/square.png', clip: { x: 256, y: 0, width: 1024, height: 1024 } });
  await b.close();
})();
