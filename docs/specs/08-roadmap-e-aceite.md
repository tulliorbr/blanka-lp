# 08 · Roadmap e critérios de aceite

## Fases

### Fase 0 — Setup (repo `blanka-lp`)
- Vite + React + TS strict, pnpm, alias `@/`.
- Tailwind v4 + `tokens.css` com toda a paleta/tipografia de [03](./03-design-system.md).
- ESLint, Prettier, Vitest, Playwright, Storybook.
- GitHub Actions: lint → typecheck → test → build → Lighthouse CI.
- Deploy de preview (Vercel/Netlify).

**Aceite:** `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm storybook` funcionam; CI verde; preview publicado.

### Fase 1 — Conteúdo e átomos
- `src/content/*` completo e tipado com o texto de [01](./01-conteudo.md).
- `ui/*` e `motion/presets.ts` com stories.

**Aceite:** todos os átomos no Storybook com variantes; nenhum texto da página fora de `content/`.

### Fase 2 — Seções estáticas (mobile-first)
- Layout (Header, MobileMenu, Footer, StickyCtaBar) + as 7 seções sem 3D, com animações de entrada básicas.

**Aceite:** página completa navegável em 375px sem scroll horizontal; todos os CTAs abrem o WhatsApp com mensagem pré-preenchida; Lighthouse mobile ≥ 90 em todas as categorias.

### Fase 3 — Interações e motion
- `TiltCard`, `Magnetic`, `StackedCards`, `ScrollWords`, `Timeline`, `SignsChecklist`, `CountUp`, `ScrollProgress`, header dinâmico, menu animado.

**Aceite:** toda interação listada no mapa de [05](./05-animacoes-e-3d.md#mapa-de-interações) tem animação; reduced-motion verificado; INP < 200 ms.

### Fase 4 — 3D
- `Scene3DRoot` + `Scene3DSlot` + `useDeviceTier`; `EmotionBlob`, `PatternKnot`, `ConfettiOrbs`; fallbacks CSS e imagem estática.

**Aceite:** um único contexto WebGL; three.js ausente do bundle inicial; 3D entra após LCP sem CLS; ≥ 50 fps em Android intermediário; arrastar o 3D não trava o scroll vertical; fallback correto com WebGL desligado.

### Fase 5 — Polimento e lançamento
- SEO (meta, OG, JSON-LD, sitemap), analytics, política de privacidade.
- Checklist ético de [07](./07-seo-etica-lgpd.md) aprovado pela Blanka.
- Testes em dispositivos reais (matriz de [06](./06-mobile-a11y-performance.md)).
- Domínio próprio + HTTPS.

**Aceite:** todas as pendências bloqueantes de [01](./01-conteudo.md#pendências-de-conteúdo) resolvidas; axe sem violações; pré-visualização do link correta no WhatsApp.

## Definition of Done (por componente)

- [ ] Pasta própria com `index.ts`, story e (se tiver lógica) teste.
- [ ] Props tipadas, sem `any`.
- [ ] Sem texto de conteúdo hardcoded.
- [ ] Funciona e foi visto em 375px primeiro.
- [ ] Estados hover/tap/focus animados; comportamento com reduced-motion definido.
- [ ] Acessível por teclado e leitor de tela.

## Testes e2e (Playwright, viewport 375×812 + 1440×900)

1. Página carrega, `h1` visível, sem erros no console.
2. Cada CTA tem `href` válido de WhatsApp com a mensagem codificada.
3. Menu mobile abre, prende foco, fecha com Esc e ao clicar num link (rolando até a âncora).
4. Checklist: marcar 1 e 3 itens mostra as mensagens corretas; nada gravado em storage.
5. `StickyCtaBar` aparece após o Hero e some no rodapé.
6. Com `reducedMotion: 'reduce'`, nenhum canvas WebGL é criado.
7. Snapshot visual de cada seção no mobile.
8. Varredura axe sem violações.
