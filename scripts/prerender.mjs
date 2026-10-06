// Pré-renderiza a página: injeta o HTML do React em dist/index.html.
// Assim buscadores e assistentes de IA que não executam JavaScript leem o conteúdo completo.
// Rodado pelo `npm run build`, depois do build do cliente e do build SSR (dist-ssr).
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const htmlPath = resolve('dist/index.html');
const serverEntry = pathToFileURL(resolve('dist-ssr/entry-server.js')).href;

const { render } = await import(serverEntry);
const appHtml = render();
const template = readFileSync(htmlPath, 'utf8');

if (!template.includes('<!--app-html-->')) {
  throw new Error('Marcador <!--app-html--> não encontrado em dist/index.html');
}
writeFileSync(htmlPath, template.replace('<!--app-html-->', appHtml));
rmSync(resolve('dist-ssr'), { recursive: true, force: true });

console.log(
  `prerender: ${(appHtml.length / 1024).toFixed(1)} KB de HTML injetados em dist/index.html`,
);
