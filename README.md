# Blanka Finoketti · Landing page

Landing page da psicóloga Blanka Finoketti: React 19 + TypeScript + Vite, Tailwind CSS v4, Motion e React Three Fiber.
Especificação completa em [`docs/specs`](docs/specs/README.md) (conteúdo original: `docs/LP Blanka.pdf`).

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Typecheck + build de produção em `dist/` |
| `npm run preview` | Serve o build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm test` | Testes unitários (Vitest) |
| `npm run e2e` | Testes e2e no celular e desktop (Playwright, inclui axe) |
| `npm run storybook` | Catálogo de componentes em http://localhost:6006 |
| `npx vite build --mode analyze` | Gera `dist/stats.html` com o tamanho dos bundles |

Na primeira vez, para o e2e: `npx playwright install chromium`.

## SEO e AEO

- **HTML pré-renderizado** no build (`src/entry-server.tsx` + `scripts/prerender.mjs`): buscadores e assistentes de IA que não executam JavaScript leem a página inteira; o navegador só hidrata.
- **`seo.plugin.ts`** gera, a partir de `src/content` e `src/seo`: meta tags, Open Graph/Twitter, JSON-LD (WebSite, WebPage, Person, MedicalBusiness com serviços, FAQPage), `robots.txt` (robôs de IA liberados), `sitemap.xml`, `llms.txt` e `site.webmanifest`.
- URL pública: variável `VITE_SITE_URL` (padrão `https://blankapsico.com`).

## Arquitetura

```
src/
  content/   texto da página (fonte única, tipado) — edite aqui, não no JSX
  sections/  uma pasta por seção; só compõem patterns/ui
  patterns/  composições reutilizáveis (PainCard, Timeline, SignsChecklist…)
  ui/        átomos sem conhecimento de conteúdo (Button, Pill, Card…)
  motion/    primitivas de animação (Reveal, SplitText, ScrollWords, TiltCard…)
  three/     3D: Scene3DProvider/Slot (bundle principal) + Scene3DRoot e cenas (chunk lazy)
  layout/    Header, MobileMenu, Footer, StickyCtaBar, ScrollProgress
  hooks/ lib/ styles/
```

Dependências só descem: `sections → patterns → ui/motion/three → hooks/lib`.

### 3D

- Um único `<Canvas>` fixo; cada `<Scene3DSlot>` marca no DOM onde uma cena aparece (drei `<View track>`).
- three.js fica num chunk separado, carregado depois do `load` da página em tempo ocioso.
- `useDeviceTier` decide: movimento reduzido → blob estático; sem WebGL/economia de dados/aparelho fraco → blob CSS animado; celular → 3D leve; desktop → 3D completo.
- O loop de render pausa quando nenhuma cena está visível.

## Antes de publicar (pendências)

Preencher em `src/content/site.ts` (em dev aparece um aviso no console enquanto forem placeholders):

- [x] **CRP** (07/44873)
- [x] **WhatsApp** ((51) 9 9666-2756 — ou trocar `booking` para `{ kind: 'url', href }` se usar agenda online)
- [x] Redes sociais (Instagram, LinkedIn, TikTok) no rodapé e no `sameAs`; e-mail opcional ainda vazio
- [x] Foto (original em `assets/photos/blanka.jpeg`; para trocar, substitua o arquivo e rode `npm run images`)
- [x] Título do topo (`hero.ts`) aprovado
- [x] Bloco final (`finalCta.ts`, "Vamos conversar?") aprovado
- [x] Domínio `https://blankapsico.com` (Vercel, com `VITE_SITE_URL`; canonical, Open Graph, sitemap, robots e llms.txt são gerados com ela)
- [x] Adicionar `www.blankapsico.com` no projeto da Vercel redirecionando para `blankapsico.com`
- [x] Imagem de compartilhamento `public/og-image.jpg` e ícones (`npm run images` regenera)
- [x] Perguntas frequentes (`src/content/faq.ts`) aprovadas
- [x] Google Search Console (verificado por DNS) e Bing Webmaster Tools (meta tag), com sitemap enviado
- [x] Perfil da Empresa no Google e cadastro e-Psi com os mesmos dados (nome, CRP, telefone, site); quando existirem, incluir os links em `site.social`
- [x] Google Tag Manager (`GTM-NZ67L6QV`) com Consent Mode v2 e aviso de cookies; o GA4 (`G-HYM64H7RVD`) é configurado dentro do GTM (ver `docs/specs/07-seo-etica-lgpd.md`)
- [x] Checklist ético do CFP em `docs/specs/07-seo-etica-lgpd.md`
