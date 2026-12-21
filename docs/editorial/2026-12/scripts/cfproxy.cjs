// Proxy local façon Cloudflare devant le serveur Astro : brotli/gzip sur le texte, cache immuable
// pour /_astro/. Usage : node cfproxy.cjs <listenPort> <upstreamPort>
const http = require('http');
const zlib = require('zlib');
const [listen, upstream] = process.argv.slice(2).map(Number);
const TEXT = /text\/|javascript|json|xml|svg|font\/ttf|wasm/;
http.createServer((req, res) => {
  const up = http.request({ host: '127.0.0.1', port: upstream, path: req.url, method: req.method, headers: { ...req.headers, 'accept-encoding': 'identity' } }, (ur) => {
    const headers = { ...ur.headers };
    if (req.url.startsWith('/_astro/')) headers['cache-control'] = 'public, max-age=31536000, immutable';
    const type = headers['content-type'] || '';
    const ae = req.headers['accept-encoding'] || '';
    if (TEXT.test(type) && !headers['content-encoding']) {
      delete headers['content-length'];
      let enc = null;
      if (/\bbr\b/.test(ae)) { enc = zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }); headers['content-encoding'] = 'br'; }
      else if (/gzip/.test(ae)) { enc = zlib.createGzip(); headers['content-encoding'] = 'gzip'; }
      res.writeHead(ur.statusCode, headers);
      if (enc) ur.pipe(enc).pipe(res); else ur.pipe(res);
    } else {
      res.writeHead(ur.statusCode, headers);
      ur.pipe(res);
    }
  });
  up.on('error', () => { res.writeHead(502); res.end(); });
  req.pipe(up);
}).listen(listen, '127.0.0.1');
