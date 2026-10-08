// Imports relativos (sem "@/"): este módulo também roda no vite.config (Node) no build.
import { about } from '../content/about.ts';
import { faq } from '../content/faq.ts';
import { hero } from '../content/hero.ts';
import { howItWorks } from '../content/howItWorks.ts';
import { pains } from '../content/pains.ts';
import { site } from '../content/site.ts';

/** Textos de SEO (título ≤ 60 e descrição ≤ 155 caracteres para não truncar no Google). */
export const seo = {
  title: 'Blanka Finoketti | Psicóloga em Santa Cruz do Sul e online',
  description:
    'Psicoterapia com acolhimento e escuta genuína, com base na Terapia do Esquema. Online ou presencial em Santa Cruz do Sul/RS. Agende sua primeira consulta.',
  ogTitle: 'Blanka Finoketti · Psicóloga',
  ogDescription:
    'Terapia do Esquema com afeto, acolhimento e escuta genuína. Online ou presencial em Santa Cruz do Sul/RS.',
  /** Nome do site no Google (linha acima do título): sem símbolos, igual ao og:site_name. */
  siteName: 'Blanka Finoketti Psicóloga',
  siteAlternateNames: ['Blanka Psicóloga', 'Blanka Psico', 'blankapsico'],
  locale: 'pt_BR',
  language: 'pt-BR',
  region: 'BR-RS',
  placename: 'Santa Cruz do Sul',
  phoneE164: '+5555996662726',
  photo: { path: '/images/blanka.jpg', width: 800, height: 800 },
  ogImage: { path: '/og-image.jpg', width: 1200, height: 630, alt: 'Blanka Finoketti, psicóloga' },
  /** Temas que a Blanka trabalha (para "knowsAbout" e palavras-chave naturais). */
  /** Verificação de propriedade (Google Search Console e Bing Webmaster Tools). */
  verification: {
    google: 'gNXFj9E9mPHznjPXvKzltBFdT9RzsS-O4CpCmNzo4jU',
    bing: 'B26B5205A37732B6A96DAED537B081F6',
  },
  topics: [
    'Psicoterapia',
    'Terapia do Esquema',
    'Ansiedade',
    'Estresse e burnout no trabalho',
    'Autossabotagem',
    'Padrões emocionais repetitivos',
    'Relacionamentos',
    'Regulação emocional',
    'Saúde mental no trabalho',
  ],
};

/** Junta a URL base com um caminho, sem barras duplicadas. */
export function absolute(siteUrl: string, path = '/') {
  return new URL(path, siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).toString();
}

/** Grafo JSON-LD (schema.org) da página: site, página, pessoa, consultório, serviços e FAQ. */
export function buildJsonLd(siteUrl: string, dateModified: string) {
  const url = absolute(siteUrl);
  const id = (fragment: string) => `${url}#${fragment}`;
  const whatsapp = `https://wa.me/${seo.phoneE164.replace('+', '')}`;
  const city = { '@type': 'City', name: 'Santa Cruz do Sul' };
  const address = {
    '@type': 'PostalAddress',
    addressLocality: 'Santa Cruz do Sul',
    addressRegion: 'RS',
    addressCountry: 'BR',
  };
  const sameAs = site.social.map((s) => s.href);

  const services = [
    {
      name: 'Psicoterapia online',
      description: 'Sessões online de 50 minutos, para qualquer lugar do Brasil.',
      areaServed: { '@type': 'Country', name: 'Brasil' },
    },
    {
      name: 'Psicoterapia presencial',
      description: 'Sessões presenciais de 50 minutos em Santa Cruz do Sul/RS.',
      areaServed: city,
    },
    {
      name: 'Terapia do Esquema',
      description: howItWorks.turningPoint,
      areaServed: [city, { '@type': 'Country', name: 'Brasil' }],
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url,
        name: seo.siteName,
        alternateName: seo.siteAlternateNames,
        inLanguage: seo.language,
        publisher: { '@id': id('person') },
      },
      {
        '@type': 'WebPage',
        '@id': id('webpage'),
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: seo.language,
        isPartOf: { '@id': id('website') },
        about: { '@id': id('practice') },
        mainEntity: { '@id': id('person') },
        primaryImageOfPage: { '@id': id('photo') },
        dateModified,
      },
      {
        '@type': 'ImageObject',
        '@id': id('photo'),
        url: absolute(siteUrl, seo.photo.path),
        width: seo.photo.width,
        height: seo.photo.height,
        caption: about.photo.alt,
      },
      {
        '@type': 'Person',
        '@id': id('person'),
        name: site.name,
        jobTitle: site.role,
        description: about.paragraphs[0],
        image: { '@id': id('photo') },
        url,
        telephone: seo.phoneE164,
        knowsLanguage: seo.language,
        knowsAbout: seo.topics,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Universidade de Santa Cruz do Sul (UNISC)',
        },
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Registro profissional',
            name: site.crp,
            recognizedBy: {
              '@type': 'Organization',
              name: 'Conselho Regional de Psicologia da 7ª Região (CRP-07)',
            },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Graduação',
            name: 'Graduação em Psicologia',
            recognizedBy: { '@type': 'CollegeOrUniversity', name: 'UNISC' },
          },
        ],
        worksFor: { '@id': id('practice') },
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        // schema.org não tem um tipo "Psicólogo": MedicalBusiness é o negócio local de saúde.
        '@type': 'MedicalBusiness',
        '@id': id('practice'),
        name: seo.siteName,
        description: `${hero.subtitle} ${howItWorks.intro}`,
        url,
        image: absolute(siteUrl, seo.photo.path),
        logo: absolute(siteUrl, '/icons/icon-512.png'),
        telephone: seo.phoneE164,
        address,
        areaServed: [city, { '@type': 'Country', name: 'Brasil' }],
        knowsLanguage: seo.language,
        founder: { '@id': id('person') },
        employee: { '@id': id('person') },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'agendamento',
          telephone: seo.phoneE164,
          url: whatsapp,
          availableLanguage: seo.language,
        },
        makesOffer: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            serviceType: 'Psicoterapia',
            provider: { '@id': id('practice') },
            ...s,
          },
        })),
        knowsAbout: pains.items.map((p) => p.title),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': id('faq'),
        isPartOf: { '@id': id('webpage') },
        mainEntity: faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}
