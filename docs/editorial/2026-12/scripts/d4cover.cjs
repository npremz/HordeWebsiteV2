// D4 cover SVG: Bolt logo tile, a fast cobalt line to an app frame whose top half is done (acid-green "3 MIN" chip) and lower half still dashed (what remains). Render PNG + square check.
const { chromium } = require('playwright-core'); const fs = require('fs');
const boltPath = 'M8.64368 11.7731C7.91976 11.7731 7.20901 11.5147 6.80099 10.9591L6.65707 11.6143L4 13L4.28684 11.6143L6.22186 3H8.59103L7.9066 6.03634C8.45941 5.44199 8.97273 5.22234 9.63083 5.22234C11.0523 5.22234 12 6.1397 12 7.81938C12 9.55074 10.9076 11.7731 8.64368 11.7731ZM9.55186 8.31036C9.55186 9.11144 8.97273 9.71871 8.22249 9.71871C7.8013 9.71871 7.4196 9.56366 7.16952 9.29233L7.53806 7.70309C7.81447 7.43176 8.13036 7.27671 8.49889 7.27671C9.06486 7.27671 9.55186 7.69017 9.55186 8.31036Z';
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1536' height='1024' viewBox='0 0 1536 1024'>
<rect width='1536' height='1024' fill='#f0e9df'/>
<rect x='372' y='232' width='170' height='170' fill='#b3a6e6'/>
<rect x='360' y='220' width='170' height='170' fill='#f7f3ea' stroke='#121212' stroke-width='5'/>
<svg x='375' y='235' width='140' height='140' viewBox='3 2.5 10 11'><path fill-rule='evenodd' d='${boltPath}' fill='#121212'/></svg>
<path d='M530 305 L640 305' stroke='#2436d4' stroke-width='8' stroke-linecap='round'/>
<path d='M600 285 L640 305 L600 325' fill='none' stroke='#2436d4' stroke-width='8' stroke-linecap='round' stroke-linejoin='round'/>
<rect x='676' y='236' width='500' height='560' fill='#b3a6e6'/>
<rect x='660' y='220' width='500' height='560' fill='#f7f3ea' stroke='#121212' stroke-width='6'/>
<line x1='660' y1='280' x2='1160' y2='280' stroke='#121212' stroke-width='5'/>
<circle cx='692' cy='250' r='9' fill='#121212'/><circle cx='722' cy='250' r='9' fill='#121212'/>
<rect x='700' y='316' width='300' height='34' fill='#121212'/>
<rect x='700' y='370' width='220' height='18' fill='#2436d4'/>
<rect x='700' y='404' width='420' height='18' fill='#121212' opacity='.85'/>
<rect x='700' y='450' width='420' height='3' fill='#121212'/>
<rect x='700' y='490' width='200' height='120' fill='none' stroke='#121212' stroke-width='4' stroke-dasharray='14 10'/>
<rect x='920' y='490' width='200' height='120' fill='none' stroke='#121212' stroke-width='4' stroke-dasharray='14 10'/>
<rect x='700' y='634' width='420' height='110' fill='none' stroke='#121212' stroke-width='4' stroke-dasharray='14 10'/>
<rect x='1040' y='160' width='190' height='78' fill='#d4f73a' stroke='#121212' stroke-width='5'/>
<text x='1135' y='213' text-anchor='middle' font-family='DejaVu Sans Mono,monospace' font-weight='700' font-size='36' fill='#121212'>3 MIN</text>
</svg>`;
fs.mkdirSync('d4', { recursive: true }); fs.writeFileSync('d4/cover.svg', svg);
(async () => {
  const b = await chromium.launch({ executablePath: fs.readFileSync(__dirname + '/chpath', 'utf8').trim(), args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1536, height: 1024 } });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: 'd4/featuredImage.png' });
  await p.screenshot({ path: 'd4/square.png', clip: { x: 256, y: 0, width: 1024, height: 1024 } });
  await b.close();
})();
