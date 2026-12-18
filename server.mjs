/**
 * Point d'entrée de production : le handler standalone d'Astro (fichiers statiques + rendu à la
 * volée), précédé des en-têtes communs à toutes les réponses. Le serveur intégré d'Astro ne
 * permet pas d'ajouter d'en-têtes aux fichiers statiques (pages pré-rendues, vidéos).
 */
import http from 'node:http';

process.env.ASTRO_NODE_AUTOSTART = 'disabled';
const { handler } = await import('./dist/server/entry.mjs');

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  // Pas de script-src : les scripts inline d'Astro et les îlots demanderaient des nonces.
  'Content-Security-Policy': "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
};

// Vidéos non versionnées (public/videos) : 30 jours au lieu des 4 h par défaut de Cloudflare.
const VIDEO_CACHE = 'public, max-age=2592000';

const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 4321);

http
  .createServer((req, res) => {
    const writeHead = res.writeHead;
    res.writeHead = function (...args) {
      for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
        if (!res.hasHeader(key)) res.setHeader(key, value);
      }
      if (req.url?.startsWith('/videos/') && res.statusCode === 200) {
        res.setHeader('Cache-Control', VIDEO_CACHE);
      }
      return writeHead.apply(this, args);
    };
    handler(req, res);
  })
  .listen(port, host, () => {
    console.log(`Server listening on http://${host}:${port}`);
  });
