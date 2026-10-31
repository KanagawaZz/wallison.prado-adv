import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';

// Gera robots.txt e sitemap.xml no build a partir de VITE_SITE_URL (.env),
// para que o domínio seja definido em um único lugar.
function seoFiles(siteUrl) {
  return {
    name: 'seo-files',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/politica-de-privacidade.html</loc>
    <lastmod>${today}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>
`,
      });
    },
  };
}

// Injeta o script de monitoramento de tráfego no <head> somente se VITE_SMT_URL e
// VITE_SMT_SITE_KEY estiverem definidas para o ambiente (hoje, só em .env.development).
function trafficMonitor(url, siteKey) {
  return {
    name: 'traffic-monitor',
    transformIndexHtml() {
      if (!url || !siteKey) return [];

      return [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: `${url}/smt.js`,
            'data-site-key': siteKey,
            'data-endpoint': `${url}/api/v1/collect`,
          },
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '');

  if (!siteUrl) {
    throw new Error('Defina VITE_SITE_URL no arquivo .env');
  }

  return {
    plugins: [seoFiles(siteUrl), trafficMonitor(env.VITE_SMT_URL, env.VITE_SMT_SITE_KEY)],
    build: {
      rollupOptions: {
        // Duas páginas: a landing e a Política de Privacidade (LGPD)
        input: {
          main: resolve(process.cwd(), 'index.html'),
          privacidade: resolve(process.cwd(), 'politica-de-privacidade.html'),
        },
      },
    },
  };
});
