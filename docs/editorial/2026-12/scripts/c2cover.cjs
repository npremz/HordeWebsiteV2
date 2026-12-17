// C2 cover SVG: a Tab key tile, a cobalt dotted path visiting three UI pieces (link, field, button) in order; the last one carries a thick focus ring with an acid-lime halo. Render PNG + square-crop check.
const { chromium } = require('playwright-core'); const fs = require('fs');
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1536' height='1024' viewBox='0 0 1536 1024'>
<rect width='1536' height='1024' fill='#f0e9df'/>
<!-- Tab key -->
<rect x='352' y='192' width='230' height='150' rx='10' fill='#b3a6e6'/>
<rect x='338' y='178' width='230' height='150' rx='10' fill='#f7f3ea' stroke='#121212' stroke-width='6'/>
<path d='M380 253 H500' stroke='#121212' stroke-width='9' stroke-linecap='round'/>
<path d='M468 223 L504 253 L468 283' fill='none' stroke='#121212' stroke-width='9' stroke-linecap='round' stroke-linejoin='round'/>
<line x1='522' y1='215' x2='522' y2='291' stroke='#121212' stroke-width='9' stroke-linecap='round'/>
<!-- path of focus -->
<path d='M453 330 C453 430 560 430 640 430 L760 430 C900 430 900 560 760 590 L560 610 C430 630 430 740 560 760 L760 760' fill='none' stroke='#2436d4' stroke-width='7' stroke-dasharray='2 18' stroke-linecap='round'/>
<!-- 1: link -->
<rect x='640' y='398' width='250' height='64' fill='#f7f3ea' stroke='#121212' stroke-width='5'/>
<rect x='668' y='422' width='150' height='14' fill='#121212'/><rect x='668' y='446' width='150' height='4' fill='#121212'/>
<circle cx='640' cy='398' r='24' fill='#f7f3ea' stroke='#121212' stroke-width='4'/><text x='640' y='407' font-family='DejaVu Sans Mono' font-weight='700' font-size='24' text-anchor='middle' fill='#121212'>1</text>
<!-- 2: field -->
<rect x='440' y='560' width='520' height='78' fill='#f7f3ea' stroke='#121212' stroke-width='5'/>
<rect x='468' y='592' width='190' height='12' fill='#121212' opacity='.35'/>
<line x1='486' y1='580' x2='486' y2='618' stroke='#2436d4' stroke-width='5'/>
<circle cx='440' cy='560' r='24' fill='#f7f3ea' stroke='#121212' stroke-width='4'/><text x='440' y='569' font-family='DejaVu Sans Mono' font-weight='700' font-size='24' text-anchor='middle' fill='#121212'>2</text>
<!-- 3: button with focus ring -->
<rect x='748' y='706' width='388' height='132' fill='#d4f73a'/>
<rect x='766' y='724' width='352' height='96' fill='none' stroke='#121212' stroke-width='7'/>
<rect x='786' y='744' width='312' height='56' fill='#121212'/>
<rect x='826' y='766' width='170' height='12' fill='#f7f3ea'/>
<path d='M1030 772 H1066 M1052 758 L1066 772 L1052 786' fill='none' stroke='#f7f3ea' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>
<circle cx='748' cy='706' r='24' fill='#d4f73a' stroke='#121212' stroke-width='4'/><text x='748' y='715' font-family='DejaVu Sans Mono' font-weight='700' font-size='24' text-anchor='middle' fill='#121212'>3</text>
<!-- AI sparkle near the path start, ghost element skipped -->
<rect x='980' y='230' width='200' height='120' fill='none' stroke='#121212' stroke-width='4' stroke-dasharray='14 10'/>
<path d='M1080 262 l10 26 l26 10 l-26 10 l-10 26 l-10 -26 l-26 -10 l26 -10 z' fill='#2436d4'/>
</svg>`;
(async () => {
  fs.mkdirSync('c2', { recursive: true }); fs.writeFileSync('c2/cover.svg', svg);
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1536, height: 1024 } });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: 'c2/featuredImage.png' });
  await p.screenshot({ path: 'c2/cover-square.png', clip: { x: 256, y: 0, width: 1024, height: 1024 } });
  await b.close();
})();
