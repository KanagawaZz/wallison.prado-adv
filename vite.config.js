import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import { Header } from './src/components/Header.js';
import { Hero } from './src/components/Hero.js';
import { TrustBar } from './src/components/TrustBar.js';
import { About } from './src/components/About.js';
import { PracticeAreas } from './src/components/PracticeAreas.js';
import { FAQ } from './src/components/FAQ.js';
import { FinalCTA } from './src/components/FinalCTA.js';
import { Footer } from './src/components/Footer.js';
import { WhatsAppButton } from './src/components/WhatsAppButton.js';
import { siteConfig as baseSiteConfig } from './src/data/siteConfig.js';
import { lawyer } from './src/data/lawyer.js';
import { navigation } from './src/data/navigation.js';
import { trustBadges } from './src/data/trustBadges.js';
import { practiceAreas } from './src/data/practiceAreas.js';
import { faq } from './src/data/faq.js';

function renderApp(siteUrl) {
  const siteConfig = { ...baseSiteConfig, baseUrl: siteUrl };
  return [
    Header({ navigation, siteConfig, lawyer }),
    '<main>',
    Hero({ lawyer, siteConfig }),
    TrustBar({ trustBadges }),
    About({ lawyer, siteConfig }),
    PracticeAreas({ practiceAreas, siteConfig }),
    FAQ({ faq, siteConfig }),
    FinalCTA({ siteConfig, lawyer }),
    '</main>',
    Footer({ lawyer, siteConfig }),
    WhatsAppButton({ siteConfig }),
  ].join('\n');
}

const jsonLdScript = (id, data) =>
  `<script type="application/ld+json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// Gera robots.txt e sitemap.xml no build a partir de VITE_SITE_URL (.env),
// para que o domínio seja definido em um único lugar.
function seoFiles(siteUrl) {
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      if (!html.includes('<div id="app"></div>')) return html;

      const staticMarkup = renderApp(siteUrl);
      const personSchema = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${siteUrl}/#wallison-prado`,
        name: lawyer.name,
        jobTitle: lawyer.title,
        identifier: lawyer.oab,
        url: siteUrl,
        worksFor: { '@id': `${siteUrl}/#advocacia` },
      };
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      };

      return html
        .replace('<div id="app"></div>', `<div id="app">${staticMarkup}</div>`)
        .replace('</head>', `${jsonLdScript('schema-person-jsonld', personSchema)}\n${jsonLdScript('schema-faq-jsonld', faqSchema)}\n</head>`);
    },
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
// VITE_SMT_SITE_KEY estiverem definidas no .env.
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
