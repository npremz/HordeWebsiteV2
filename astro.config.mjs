// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';

const PORT = parseInt(process.env.PORT || '4328', 10);

// Deployed environments use the Node server for runtime endpoints such as the contact form.
const isProd = process.env.SITE_ENV === 'production';
const isDeployed = isProd || process.env.SITE_ENV === 'staging';
const previewsUnpublishedPosts = process.env.BLOG_PREVIEW_UNPUBLISHED === '1';
const siteUrl = (process.env.PUBLIC_SITE_URL || (isProd ? 'https://hordeagence.com' : 'https://waf.hordagency.com')).replace(/\/$/, '');

if (isProd && siteUrl !== 'https://hordeagence.com') {
  throw new Error(`Production builds must use https://hordeagence.com as site URL. Received: ${siteUrl}`);
}

if (isProd && previewsUnpublishedPosts) {
  throw new Error('Production builds cannot enable BLOG_PREVIEW_UNPUBLISHED.');
}

const redirectSourcePaths = new Set([
  '/',
  '/about',
  '/blog',
  '/contact',
  '/confidentialite',
  '/cookies',
  '/mentions-legales',
  '/projets',
  '/services',
]);

const noindexSitemapPaths = new Set([
  '/en/blog/category/performance-web',
  '/en/blog/category/strategy',
  '/en/blog/category/ux-design',
  '/en/projets/audit-offert',
  '/en/projets/applications-evenementielles',
  '/en/projets/creation-ecommerce',
  '/en/projets/creation-landing-page',
  '/en/projets/creation-mvp-saas',
  '/en/projets/optimisation-site-web',
  '/en/projets/refonte-site-web',
  '/fr/blog/category/performance-web',
  '/fr/blog/category/strategie',
  '/fr/blog/category/ux-design',
  '/fr/projets/audit-offert',
  '/fr/projets/applications-evenementielles',
  '/fr/projets/creation-ecommerce',
  '/fr/projets/creation-landing-page',
  '/fr/projets/creation-mvp-saas',
  '/fr/projets/optimisation-site-web',
  '/fr/projets/refonte-site-web',
]);

/**
 * @param {string} page
 */
function shouldIncludeInSitemap(page) {
  try {
    const normalizedPath = new URL(page).pathname.replace(/\/$/, '') || '/';
    if (redirectSourcePaths.has(normalizedPath)) return false;
    if (/^\/[a-z]{2}\/404$/.test(normalizedPath)) return false;
    if (/^\/[a-z]{2}\/lab(\/|$)/.test(normalizedPath)) return false;
    if (/^\/(fr|en)\/(cookies|mentions-legales|confidentialite)$/.test(normalizedPath)) return false;
    if (noindexSitemapPaths.has(normalizedPath)) return false;
    return true;
  } catch {
    return true;
  }
}

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  // Keep routing aligned with canonical URLs, hreflang links and the sitemap.
  // In production, Astro permanently redirects /page to /page/.
  trailingSlash: 'always',
  redirects: {
    // Article « se démarque » : slugs sans année (2026-12).
    '/fr/blog/comment-creer-site-web-qui-se-demarque-2026/': {
      status: 301,
      destination: '/fr/blog/comment-creer-site-web-qui-se-demarque/',
    },
    '/en/blog/how-to-make-your-website-stand-out-2026/': {
      status: 301,
      destination: '/en/blog/how-to-make-your-website-stand-out/',
    },
    // Pagination du blog : la page 1 n'existe qu'à l'URL de base.
    '/fr/blog/page/1/': {
      status: 301,
      destination: '/fr/blog/',
    },
    '/en/blog/page/1/': {
      status: 301,
      destination: '/en/blog/',
    },
    // Café Belga renommé Café Loma (2026-11).
    '/fr/projets/cafe-belga/': {
      status: 301,
      destination: '/fr/projets/cafe-loma/',
    },
    '/en/projets/cafe-belga/': {
      status: 301,
      destination: '/en/projets/cafe-loma/',
    },
    // Audit offert repositionné UX/UI (2026-11).
    '/fr/services/audit-seo-technique-bruxelles/': {
      status: 301,
      destination: '/fr/services/audit-ux-ui-bruxelles/',
    },
    '/en/services/technical-seo-audit-brussels/': {
      status: 301,
      destination: '/en/services/ux-ui-audit-brussels/',
    },
    '/fr/services/audit-offert/': {
      status: 301,
      destination: '/fr/services/audit-ux-ui-bruxelles/',
    },
    '/en/services/audit-offert/': {
      status: 301,
      destination: '/en/services/ux-ui-audit-brussels/',
    },
    '/fr/services/refonte-site-web/': {
      status: 301,
      destination: '/fr/services/refonte-site-web-bruxelles/',
    },
    '/en/services/refonte-site-web/': {
      status: 301,
      destination: '/en/services/website-redesign-brussels/',
    },
    '/fr/services/creation-mvp-saas/': {
      status: 301,
      destination: '/fr/services/developpement-mvp-bruxelles/',
    },
    '/en/services/creation-mvp-saas/': {
      status: 301,
      destination: '/en/services/mvp-development-brussels/',
    },
    // Slugs anglais alignés sur les requêtes anglophones (nov. 2026).
    '/en/services/creation-ecommerce/': {
      status: 301,
      destination: '/en/services/ecommerce-website-brussels/',
    },
    '/en/services/creation-landing-page/': {
      status: 301,
      destination: '/en/services/landing-page-design-brussels/',
    },
    '/en/services/optimisation-site-web/': {
      status: 301,
      destination: '/en/services/website-optimization-brussels/',
    },
  },
  // Astro 7: les environnements déployés utilisent le serveur Node ; les pages
  // statiques conservent leur `prerender: true`.
  output: isDeployed ? 'server' : 'static',
  adapter: node({ mode: 'standalone' }),
  build: {
    inlineStylesheets: 'always',
  },
  server: {
    host: '0.0.0.0',
    port: PORT
  },
  integrations: [
    react({ include: ['**/components/**/*.tsx'] }),
    sitemap({
      filter: shouldIncludeInSitemap,
    })
  ],
  prefetch: true,
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        'matter-js',
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
      ],
    },
    server: {
      strictPort: true,
      // DEV_PUBLIC_HOST : serveur de dev exposé derrière un reverse proxy HTTPS (ex. preview VPS).
      allowedHosts: process.env.DEV_PUBLIC_HOST ? [process.env.DEV_PUBLIC_HOST] : undefined,
      hmr: process.env.DEV_PUBLIC_HOST
        ? { protocol: 'wss', host: process.env.DEV_PUBLIC_HOST, clientPort: 443 }
        : {
            protocol: 'ws',
            host: 'localhost',
            clientPort: PORT,
          },
    },
    build: {
      reportCompressedSize: false,
    },
  },
});
