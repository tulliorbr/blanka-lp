# Specs — Landing Page Blanka Finoketti · Psicóloga

Specs para criar o repositório `blanka-lp`: uma landing page em **React**, com a **componentização como princípio de arquitetura**, layout **colorido**, **mobile-first**, **todas as interações animadas** e **cenas 3D** em pontos-chave.

Fonte de conteúdo: `LP Blanka.pdf` (transcrito em [01-conteudo.md](./01-conteudo.md)).

## Índice

| # | Arquivo | O que define |
|---|---------|--------------|
| 00 | [00-visao-geral.md](./00-visao-geral.md) | Objetivo, público, métricas de sucesso, escopo |
| 01 | [01-conteudo.md](./01-conteudo.md) | Seções, copy final (do PDF), CTAs, pendências de conteúdo |
| 02 | [02-arquitetura.md](./02-arquitetura.md) | Stack, estrutura de pastas, regras de componentização |
| 03 | [03-design-system.md](./03-design-system.md) | Cores, tipografia, espaçamento, tokens, breakpoints |
| 04 | [04-componentes.md](./04-componentes.md) | Catálogo de componentes, props e responsabilidades |
| 05 | [05-animacoes-e-3d.md](./05-animacoes-e-3d.md) | Sistema de motion, cenas 3D, fallbacks |
| 06 | [06-mobile-a11y-performance.md](./06-mobile-a11y-performance.md) | Responsividade, acessibilidade, orçamento de performance |
| 07 | [07-seo-etica-lgpd.md](./07-seo-etica-lgpd.md) | SEO, regras do CFP para divulgação, LGPD |
| 08 | [08-roadmap-e-aceite.md](./08-roadmap-e-aceite.md) | Fases de entrega e critérios de aceite |

## Decisões-chave (resumo)

- **Vite + React 19 + TypeScript**, Tailwind CSS v4 (tokens via `@theme`), **Motion** (`motion/react`) para animações, **React Three Fiber + drei** para 3D.
- **Conteúdo separado da apresentação**: todo texto vive em `src/content/*.ts` tipado; seções só compõem componentes.
- **Um único `<Canvas>` WebGL** (drei `<View>`) para todas as cenas 3D — economiza memória/GPU no celular.
- **3D é progressivo**: carregado sob demanda depois do LCP, com fallback animado em CSS/SVG para aparelhos fracos e `prefers-reduced-motion`.
- **Conformidade com o CFP** (CRP visível, sem promessa de resultado, sem depoimentos) tratada como requisito, não detalhe.

## Itens bloqueantes (precisam da Blanka)

Ver lista completa em [01-conteudo.md › Pendências](./01-conteudo.md#pendências-de-conteúdo). Os principais: **número do CRP**, **WhatsApp/link de agendamento**, **fotos profissionais**, **aprovação do texto do Hero** (não existe no PDF — proposto aqui).
