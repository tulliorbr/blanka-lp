import { about } from '../content/about.ts';
import { education } from '../content/education.ts';
import { faq } from '../content/faq.ts';
import { hero } from '../content/hero.ts';
import { howItWorks } from '../content/howItWorks.ts';
import { pains } from '../content/pains.ts';
import { signs } from '../content/signs.ts';
import { site } from '../content/site.ts';
import { absolute, seo } from './schema.ts';

/** Robôs de busca e de IA explicitamente liberados (AEO: a página é citável em respostas). */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
  'meta-externalagent',
];

export function robotsTxt(siteUrl: string) {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    '# Assistentes e buscadores de IA: liberados para ler e citar a página.',
    ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${absolute(siteUrl, '/sitemap.xml')}`,
    '',
  ].join('\n');
}

export function sitemapXml(siteUrl: string, lastmod: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${absolute(siteUrl)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${absolute(siteUrl, seo.photo.path)}</image:loc>
    </image:image>
  </url>
</urlset>
`;
}

/** /llms.txt (llmstxt.org): resumo em Markdown para assistentes de IA. */
export function llmsTxt(siteUrl: string) {
  const whatsapp = `https://wa.me/${seo.phoneE164.replace('+', '')}`;
  return [
    `# ${seo.siteName}`,
    '',
    `> ${site.name} é psicóloga (${site.crp}) formada pela UNISC, com formação em andamento em Terapia do Esquema com Ana Rizzon. Atende online e presencialmente em Santa Cruz do Sul/RS, em sessões de 50 minutos. ${hero.subtitle}`,
    '',
    '## Sobre',
    '',
    ...about.paragraphs.flatMap((p) => [p, '']),
    '## No que a terapia pode ajudar',
    '',
    ...pains.items.map((p) => `- **${p.title}**: ${p.description}`),
    '',
    '## Como funciona o atendimento',
    '',
    howItWorks.intro,
    '',
    howItWorks.understanding,
    '',
    howItWorks.turningPoint,
    '',
    '## Formação e experiência',
    '',
    ...education.items
      .map((e) =>
        [e.highlight ? `${e.highlight.value}${e.highlight.suffix} ${e.title}` : e.title, e.detail]
          .filter(Boolean)
          .join(': '),
      )
      .map((line) => `- ${line}`),
    '',
    '## Quando é hora de buscar atendimento?',
    '',
    signs.intro,
    '',
    ...signs.items.map((s) => `- ${s.text}`),
    '',
    '## Perguntas frequentes',
    '',
    ...faq.items.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
    '## Contato e agendamento',
    '',
    // Links em Markdown ([nome](url)): o formato do llmstxt.org, exigido pelo Lighthouse.
    `- [Site oficial](${absolute(siteUrl)}): página com atendimento, formação e perguntas frequentes`,
    `- [WhatsApp ${site.phoneDisplay}](${whatsapp}): agendamento da primeira consulta`,
    ...site.social.map((s) => `- [${s.label} ${s.handle}](${s.href})`),
    '',
    `Registro profissional: ${site.crp}. Local: Santa Cruz do Sul/RS e online.`,
    '',
  ].join('\n');
}

export function webManifest() {
  return JSON.stringify(
    {
      name: seo.siteName,
      short_name: 'Blanka',
      description: seo.description,
      lang: seo.language,
      start_url: '/',
      display: 'browser',
      background_color: '#fff7ee',
      theme_color: '#fff7ee',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        {
          src: '/icons/icon-512-maskable.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    },
    null,
    2,
  );
}
