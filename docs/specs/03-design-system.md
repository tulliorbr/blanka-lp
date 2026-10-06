# 03 · Design system

Direção visual: **colorido, quente e acolhedor** — não "clínico". Fundo creme suave, blocos de cor saturada mas não agressiva, formas orgânicas (blobs, cantos bem arredondados), tipografia serifada expressiva nos títulos.

## Cores

Todas definidas como tokens em `src/styles/tokens.css` (`@theme`). **Texto sobre cor de destaque é sempre `ink`** (contraste ≥ 4,5:1 verificado para todas as cores abaixo).

| Token | Hex | Uso |
|---|---|---|
| `--color-cream` | `#FFF7EE` | Fundo principal |
| `--color-paper` | `#FFFFFF` | Cards sobre creme |
| `--color-ink` | `#2A1E3F` | Texto principal, botão escuro (ameixa profunda) |
| `--color-ink-soft` | `#5B4E70` | Texto secundário (≥ 4,5:1 sobre creme) |
| `--color-coral` | `#FF7A5C` | **Primária** — CTAs, burnout |
| `--color-lilac` | `#B79CFF` | Padrões, Terapia do Esquema |
| `--color-sun` | `#FFC845` | Autossabotagem, destaques |
| `--color-sky` | `#7CC6FE` | Ansiedade, online |
| `--color-rose` | `#FF9EC7` | Relações, afeto |
| `--color-mint` | `#8FD9B6` | Emoções, presencial, "check" |

Cada tom tem uma variante `-soft` (mesma cor a ~20% sobre creme) para fundos de seção e uma `-deep` (≈ 15% mais escura) para bordas/hover.

**Ritmo de cor por seção** (fundo):

| Seção | Fundo |
|---|---|
| Hero | creme + blob 3D multicolor |
| Sobre | `lilac-soft` |
| Como ajuda | creme; cada card na sua cor |
| Atendimento | `ink` (seção escura — contraste dramático para "Mas entender não basta.") |
| Formação | `sun-soft` |
| Quando buscar | `mint-soft` |
| CTA final | gradiente animado coral → rose → lilac |

Gradiente de marca: `linear-gradient(120deg, coral, rose 40%, lilac 70%, sky)`.

**Dark mode:** fora do escopo inicial (LP com paleta de marca fixa). Tokens permitem adicionar depois.

## Tipografia

| Papel | Fonte | Peso | Observação |
|---|---|---|---|
| Display / títulos | **Fraunces** (variável) | 500–700, eixo `SOFT` 100, `WONK` 1 | Serifa calorosa, com personalidade |
| Texto / UI | **Plus Jakarta Sans** (variável) | 400–700 | Legível em telas pequenas |

Carregar via `@fontsource-variable/*` (self-hosted, sem Google Fonts em runtime), `font-display: swap`, preload só do arquivo do Hero.

Escala fluida (mobile → desktop), com `clamp()`:

| Token | Tamanho |
|---|---|
| `text-display` | clamp(2.5rem, 8vw + 1rem, 5.5rem) |
| `text-h2` | clamp(2rem, 5vw + 0.5rem, 3.5rem) |
| `text-h3` | clamp(1.25rem, 2vw + 0.75rem, 1.75rem) |
| `text-lead` | clamp(1.125rem, 1vw + 0.9rem, 1.375rem) |
| `text-body` | 1rem (mín. 16px — evita zoom no iOS) |
| `text-small` | 0.875rem |

Altura de linha: títulos 1.05–1.15; texto 1.6. Largura de leitura máx.: `65ch`.

## Espaçamento, raio, sombra

- Escala de espaço base 4px (padrão Tailwind).
- Padding vertical de seção: `py-20` mobile → `py-32` desktop.
- Gutter lateral: **16px** mobile, 24px tablet, container máx. 1200px.
- Raios: `--radius-sm 12px`, `--radius-md 20px`, `--radius-lg 32px`, `--radius-blob` (border-radius orgânico animável, ex.: `60% 40% 30% 70% / 60% 30% 70% 40%`).
- Sombras coloridas (não cinza): `0 20px 40px -12px color-mix(in oklch, var(--tone) 45%, transparent)`.

## Breakpoints (mobile-first)

| Nome | Min-width | Alvo |
|---|---|---|
| base | 0 | 360–479 (celulares) — **design de referência** |
| `sm` | 480px | celulares grandes |
| `md` | 768px | tablets |
| `lg` | 1024px | notebooks |
| `xl` | 1280px | desktops |

O layout deve ser desenhado e validado **primeiro em 375×812** e 360×740.

## Elementos de marca

- **Wordmark**: "Blanka Finoketti" em Fraunces + "psicóloga" em Plus Jakarta, caixa baixa, espaçado.
- **Blobs orgânicos** em SVG como decoração de fundo (morphing lento).
- **Grão/noise** sutil (SVG `feTurbulence` estático, opacidade 4%) sobre os fundos coloridos para dar textura.
- Ícones lucide com `stroke-width 1.75`, dentro de círculos na cor do tom.
