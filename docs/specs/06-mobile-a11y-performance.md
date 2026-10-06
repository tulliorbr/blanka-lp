# 06 · Mobile, acessibilidade e performance

## Mobile-first (prioridade)

- Desenhar e implementar **primeiro em 375×812**; depois expandir com `sm/md/lg/xl`.
- Alvos de toque ≥ **48×48px**, espaçamento ≥ 8px entre alvos.
- Texto base 16px (evita zoom automático no iOS).
- `StickyCtaBar` sempre a um polegar de distância após o Hero.
- Usar `100dvh` (não `100vh`) no Hero; respeitar `safe-area-inset-*` (notch e barra de gestos).
- Sem hover-dependência: todo conteúdo revelado por hover também é acessível por tap/foco.
- Gestos: arrastar o 3D **não pode** bloquear o scroll vertical — usar `touch-action: pan-y` no slot e só capturar arrasto horizontal (ou exigir gesto iniciado sobre o objeto).
- Layout por seção no mobile:
  - Hero: título → subtítulo → CTA → blob 3D abaixo (≈ 45vh) → chips.
  - Sobre: foto em blob no topo, texto abaixo.
  - Dores: cards empilhados (sticky stack).
  - Atendimento: chips em linha com scroll horizontal (snap), 3D acima do texto.
  - Formação: timeline vertical à esquerda.
  - Sinais: lista de botões em coluna única.

### Matriz de teste de dispositivos

| Dispositivo | Navegador |
|---|---|
| iPhone SE (375×667) / iPhone 13–15 | Safari iOS 17+ |
| Android intermediário (ex.: Galaxy A-series, Moto G) | Chrome |
| iPad | Safari |
| Desktop | Chrome, Firefox, Safari, Edge (últimas 2 versões) |

## Acessibilidade (WCAG 2.2 AA)

- HTML semântico: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`; um único `h1`.
- Contraste ≥ 4,5:1 para texto (já garantido pela regra "texto sobre cor = `ink`").
- `focus-visible` sempre visível (anel `ink` 3px + offset), inclusive em cards e itens do checklist.
- Navegação completa por teclado; `MobileMenu` com foco preso e `Esc`.
- `SplitText` / `ScrollWords`: texto inteiro disponível para leitores de tela (`aria-label` no container, fragmentos com `aria-hidden`).
- Canvas 3D é **decorativo**: `aria-hidden="true"`, sem informação exclusiva nele.
- `SignsChecklist`: `role="checkbox"` + `aria-checked`, feedback em região `aria-live="polite"`.
- Imagens com `alt` descritivo (a foto da Blanka: "Blanka Finoketti, psicóloga, sorrindo…").
- Respeitar `prefers-reduced-motion` (ver [05](./05-animacoes-e-3d.md#movimento-reduzido)).
- `lang="pt-BR"`.
- Verificação automatizada com `@axe-core/playwright` no CI + revisão manual com VoiceOver (iOS) e TalkBack.

## Orçamento de performance

| Métrica | Orçamento (mobile, 4G lento, Moto G Power no Lighthouse) |
|---|---|
| LCP | < 2,5 s (elemento LCP = título do Hero, **não** o 3D) |
| INP | < 200 ms |
| CLS | < 0,05 |
| JS inicial (gzip) | **≤ 120 KB** (React + Motion + app), **sem** three.js — _medido na v1: 129 KB_ |
| Chunk 3D (gzip) | ≤ 250 KB, carregado em idle após LCP |
| Fontes | ≤ 2 arquivos variáveis woff2, subset latin |
| Imagens | AVIF/WebP, `srcset`, foto do Sobre ≤ 80 KB no mobile |

Técnicas obrigatórias:

- Importar Motion via `LazyMotion` + `domAnimation` (features carregadas sob demanda) e usar `m.*`.
- `three`, R3F e drei **somente** no chunk lazy; verificar com `rollup-plugin-visualizer` no CI.
- Pré-conectar/preload só da fonte do título.
- Lenis apenas em `pointer: fine` (desktop).
- `will-change` aplicado só durante a animação.
- Teste de FPS: rolar a página inteira em Android intermediário mantendo ≥ 50 fps (Chrome DevTools Performance, CPU 4× slowdown).
