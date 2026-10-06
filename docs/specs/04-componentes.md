# 04 · Catálogo de componentes

Cada componente: pasta própria, story no Storybook, teste quando tiver lógica. Props abaixo são o contrato mínimo.

## `ui/` — átomos

| Componente | Props principais | Notas |
|---|---|---|
| `Button` | `variant: 'primary' \| 'secondary' \| 'ghost'`, `size: 'sm' \| 'md' \| 'lg'`, `asChild?`, `icon?` | Estados animados: hover (scale 1.03 + sombra colorida), tap (scale 0.96), focus-visible (anel 3px). Altura mín. 48px. |
| `CtaButton` | `location: CtaLocation`, `size?`, `variant?` | Usa `lib/booking.ts` para `href` e `lib/analytics.ts` no clique. Label padrão de `site.ts`. Envolto em `Magnetic` no desktop. Ícone de seta que desliza no hover. |
| `Container` | `size?: 'prose' \| 'default' \| 'wide'` | Gutter 16px mobile. |
| `Section` | `id`, `tone?: ColorTone \| 'ink' \| 'cream'`, `labelledBy` | `<section>` com fundo por token, `scroll-margin-top` = altura do header. |
| `Heading` | `level: 1–4`, `size?`, `as?` | Separa nível semântico do tamanho visual. |
| `Text` | `size: 'lead' \| 'body' \| 'small'`, `tone?` | |
| `Pill` | `tone: ColorTone`, `children` | Palavras-chave (afeto, acolhimento…). |
| `Chip` | `icon`, `label`, `tone?` | Info-chips (Online, 50 min…). |
| `Card` | `tone?`, `elevated?`, `as?` | Só aparência; animação vem de wrappers. |
| `Icon` | `name: IconName`, `size?`, `tone?` | Wrapper do lucide com círculo colorido opcional. |
| `Image` | `src`, `alt`, `sizes`, `priority?` | `<picture>` AVIF/WebP/JPG, `width/height` fixos (CLS 0), `loading="lazy"` exceto `priority`. |
| `VisuallyHidden` | `children` | |

## `motion/` — comportamento animado (ver [05](./05-animacoes-e-3d.md))

| Componente | Props | Responsabilidade |
|---|---|---|
| `Reveal` | `preset?: 'fadeUp' \| 'fadeIn' \| 'scaleIn' \| 'blurIn'`, `delay?`, `once? = true` | Anima entrada ao entrar na viewport (`whileInView`, `amount: 0.3`). |
| `Stagger` | `gap? = 0.08`, `children` | Orquestra filhos `Reveal` em sequência. |
| `SplitText` | `text`, `by: 'word' \| 'char'`, `as` | Título que entra palavra por palavra (máscara + translateY). Texto completo em `aria-label`. |
| `ScrollWords` | `text`, `highlight?: string[]` | Opacidade de cada palavra ligada ao progresso do scroll (0.15 → 1). Usado em "Mas entender não basta…". |
| `CountUp` | `to`, `suffix?`, `duration?` | Número que conta ao entrar na tela (4 anos, 50 min). |
| `TiltCard` | `max? = 10`, `glare? = true` | Inclinação 3D por ponteiro (desktop) com reflexo; no mobile, leve tilt no `tap`. |
| `Magnetic` | `strength? = 0.3` | Elemento é atraído pelo cursor (só `pointer: fine`). |
| `Parallax` | `speed` | translateY ligado ao scroll. |
| `DrawPath` | `d`, `stroke` | SVG com `pathLength` 0→1 no scroll (linha da timeline, sublinhados à mão). |
| `MorphBlob` | `tone`, `duration?` | Blob SVG/CSS decorativo que muda de forma em loop. Também é fallback do 3D. |
| `presets.ts` | — | Durações, easings, springs e variants compartilhados. |

## `patterns/` — composições

| Componente | Composição | Comportamento |
|---|---|---|
| `SectionHeader` | eyebrow `Pill` + `Heading` (com `SplitText`) + `Text` | Entrada escalonada. |
| `QuoteHighlight` | citação grande + aspas animadas + `DrawPath` sublinhado | Sublinhado "à mão" desenhado no scroll. |
| `InfoChips` | lista de `Chip` | Pop-in escalonado com spring. |
| `PainCard` | `TiltCard` > `Card` + `Icon` + título + descrição | Ver detalhes abaixo. |
| `StackedCards` | lista de `PainCard` | Mobile: cards empilhados com `position: sticky` que escalam/escurecem levemente conforme o próximo cobre. Desktop: grid 3×2 com stagger. |
| `Timeline` | `DrawPath` vertical + itens `Reveal` + `CountUp` | Linha desenha conforme rola; marcador do item "em andamento" pulsa. |
| `SignsChecklist` | lista de `SignItem` + `SignsFeedback` | Ver detalhes abaixo. |
| `StepFlow` | 3 passos Compreender → Perceber → Transformar | Conector entre passos desenhado no scroll. |

### `PainCard`

- Props: `pain: PainPoint`, `index: number`.
- Fundo na cor do tom, número grande "01…06" em Fraunces translúcido no canto.
- **Interação**: desktop — tilt 3D + ícone faz micro-animação própria no hover (ex.: `battery-low` "esvazia", `repeat` gira, `wind` sopra). Mobile — ao tocar, card faz "squish" (scale 0.97 → 1 com spring) e o ícone anima.
- Ícones animados: animar o SVG do lucide via `motion.svg` + variants (sem Lottie, para não pesar).

### `SignsChecklist`

- Cada sinal é um `<button role="checkbox" aria-checked>` grande (alvo ≥ 48px) com check que se desenha (`pathLength`) e fundo que preenche com a cor `mint`.
- Ao marcar ≥ 1 item, aparece `SignsFeedback` (animação de layout `AnimatePresence`):
  - 1–2 marcados: "Se algo aqui ressoou em você, conversar pode ajudar."
  - 3+: "Você não precisa lidar com isso sozinho(a). Que tal darmos o primeiro passo juntos?"
  - Sempre seguido da frase do PDF e do `CtaButton location="signs"`.
- Micro-celebração leve ao marcar (partículas `ConfettiOrbs` pequenas e suaves, nunca festivas demais).
- **Nada é salvo nem enviado**; texto auxiliar: "Suas respostas não são salvas — é só para você." Não é teste nem diagnóstico (deixar isso explícito).
- Estado local (`useState<Set<string>>`); lógica de mensagem em função pura testada.

## `sections/`

Cada seção: importa seu conteúdo de `content/`, compõe `patterns`/`ui`, e opcionalmente declara um `Scene3DSlot`.

| Seção | Composição | 3D |
|---|---|---|
| `Hero` | `SplitText` título, `Text`, 2 botões, `InfoChips`, `Scene3DSlot scene="emotionBlob"` | **EmotionBlob** |
| `About` | `Image` com máscara blob animada, texto em `Reveal`, `Pill`s, `QuoteHighlight` | — (blobs SVG) |
| `Pains` | `SectionHeader` + `StackedCards` + `CtaButton` | — |
| `HowItWorks` | `InfoChips`, parágrafo, `ScrollWords`, `StepFlow`, `Scene3DSlot scene="patternKnot"` | **PatternKnot** |
| `Education` | `SectionHeader` + `Timeline` | — |
| `Signs` | `SectionHeader` + `SignsChecklist` | **ConfettiOrbs** (sutil, ao marcar) |
| `FinalCta` | fundo gradiente animado + frase + `CtaButton` | reutiliza EmotionBlob pequeno (opcional) |

## `layout/`

| Componente | Comportamento |
|---|---|
| `Header` | Transparente no topo; ao rolar, vira "pílula" flutuante com blur e sombra. Esconde ao rolar para baixo, volta ao rolar para cima (`useScrollDirection`). Link ativo com indicador que desliza (`layoutId`). |
| `MobileMenu` | Tela cheia, fundo que expande em círculo a partir do botão (`clip-path`), links entram em stagger, foco preso dentro, fecha com Esc/clique em link. Ícone hambúrguer → X morph. |
| `StickyCtaBar` | **Só mobile.** Barra fixa inferior com "Agendar primeira consulta" que aparece (slide-up) depois do Hero e some sobre o `FinalCta`/rodapé. Respeita `env(safe-area-inset-bottom)`. |
| `ScrollProgress` | Barra fina no topo com o gradiente de marca, `scaleX` ligado ao scroll. |
| `Footer` | Dados de contato, CRP, aviso CVV 188/SAMU 192, ©. |
| `SkipLink` | "Pular para o conteúdo". |
