import type { Plugin } from 'vite';

/** Fontes usadas na primeira dobra (subset latin): pré-carregadas para não trocarem depois da pintura. */
const PRELOAD_FONTS = [
  /^fraunces-latin-soft-normal-.*\.woff2$/,
  /^plus-jakarta-sans-latin-wght-normal-.*\.woff2$/,
];

/**
 * Desempenho no build (não muda o visual):
 * - CSS embutido no HTML: some a requisição que bloqueava a renderização;
 * - preload das fontes principais: chegam junto com o HTML, sem esperar o CSS.
 */
export function perfPlugin(): Plugin {
  return {
    name: 'blanka-perf',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle) return html;
        const assets = Object.values(bundle).filter((f) => f.type === 'asset');

        const preloads = assets
          .filter((f) => PRELOAD_FONTS.some((re) => re.test(f.fileName.replace(/^assets\//, ''))))
          .map(
            (f) =>
              `<link rel="preload" href="/${f.fileName}" as="font" type="font/woff2" crossorigin />`,
          );

        const inlined = html.replace(
          /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g,
          (tag, fileName: string) => {
            const css = assets.find((f) => f.fileName === fileName);
            return css ? `<style>${String(css.source)}</style>` : tag;
          },
        );
        return inlined.replace('</head>', `  ${preloads.join('\n    ')}\n  </head>`);
      },
    },
  };
}
