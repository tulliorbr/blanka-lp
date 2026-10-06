import type { Plugin } from 'vite';
import { renderHead } from './src/seo/head.ts';
import { llmsTxt, robotsTxt, sitemapXml, webManifest } from './src/seo/files.ts';

/**
 * SEO/AEO a partir do conteúdo (src/content):
 * - injeta meta tags + JSON-LD no lugar de <!--seo-head--> do index.html;
 * - gera robots.txt, sitemap.xml, llms.txt e site.webmanifest (servidos também em dev).
 */
export function seoPlugin(siteUrl: string): Plugin {
  const today = new Date().toISOString().slice(0, 10);
  const files: Record<string, { type: string; body: () => string }> = {
    'robots.txt': { type: 'text/plain', body: () => robotsTxt(siteUrl) },
    'sitemap.xml': { type: 'application/xml', body: () => sitemapXml(siteUrl, today) },
    'llms.txt': { type: 'text/markdown', body: () => llmsTxt(siteUrl) },
    'site.webmanifest': { type: 'application/manifest+json', body: () => webManifest() },
  };

  return {
    name: 'blanka-seo',
    transformIndexHtml(html) {
      return html.replace('<!--seo-head-->', renderHead(siteUrl, today));
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[req.url?.slice(1) ?? ''];
        if (!file) return next();
        res.setHeader('Content-Type', `${file.type}; charset=utf-8`);
        res.end(file.body());
      });
    },
    generateBundle() {
      for (const [fileName, file] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source: file.body() });
      }
    },
  };
}
