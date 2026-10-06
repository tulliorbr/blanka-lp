# 05 · Animações e 3D

Regra geral: **toda interação tem resposta animada** (hover, tap, foco, abrir/fechar, entrar na tela, scroll). Mas a animação serve ao acolhimento — movimentos **suaves e orgânicos**, nunca bruscos ou ansiogênicos (é uma página para pessoas ansiosas).

## Sistema de motion (`motion/presets.ts`)

```ts
export const duration = { fast: 0.18, base: 0.35, slow: 0.6, slower: 0.9 };
export const ease = {
  out: [0.22, 1, 0.36, 1],       // padrão de entrada
  inOut: [0.65, 0, 0.35, 1],
};
export const spring = {
  soft:   { type: 'spring', stiffness: 120, damping: 20 },
  bouncy: { type: 'spring', stiffness: 300, damping: 18 }, // taps, chips
};
export const variants = {
  fadeUp:  { hidden: { opacity: 0, y: 24 },  visible: { opacity: 1, y: 0 } },
  scaleIn: { hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1 } },
  blurIn:  { hidden: { opacity: 0, filter: 'blur(8px)' }, visible: { opacity: 1, filter: 'blur(0px)' } },
};
```

- Animar **apenas `transform`, `opacity`, `filter` e `clip-path`** — nunca `width/height/top/left`.
- No mobile, distâncias de deslocamento reduzidas em ~40% e `blurIn` substituído por `fadeUp` (blur custa caro em GPU fraca).

## Mapa de interações

| Onde | Gatilho | Animação |
|---|---|---|
| Carregamento | primeira pintura | Título do Hero entra palavra por palavra; blob 3D cresce de 0.6 → 1 com spring; chips em stagger. **Sem tela de loading.** |
| Botões | hover / tap / foco | scale + sombra colorida; seta desliza; `Magnetic` no desktop |
| Links do menu | hover / ativo | sublinhado que cresce da esquerda; indicador ativo com `layoutId` |
| Header | scroll | encolhe para pílula; esconde/mostra conforme direção |
| Seções | entrar na viewport | `Reveal` + `Stagger` |
| Sobre | scroll | foto com máscara blob que muda de forma; citação com sublinhado desenhado |
| Cards de dores | scroll (mobile) | empilhamento sticky; card anterior escala para 0.94 |
| Cards de dores | hover / tap | tilt 3D + glare; ícone com micro-animação própria |
| Atendimento | scroll | `ScrollWords` em "Mas entender não basta…"; nó 3D se desfaz |
| Formação | scroll | linha da timeline desenhada; `CountUp` "4 anos" |
| Sinais | tap | check desenhado, fundo preenche, partículas suaves, feedback com `AnimatePresence` |
| CTA final | contínuo | gradiente de fundo em movimento lento (`background-position`, 12s loop) |
| Global | scroll | `ScrollProgress` |
| Desktop | ponteiro | cursor seguidor opcional (círculo que cresce sobre elementos clicáveis) — `pointer: fine` apenas |

## 3D — arquitetura

- **Um único `<Canvas>`** fixo (`position: fixed; inset: 0; pointer-events: none`) montado por `Scene3DRoot`, com drei **`<View>`**: cada seção coloca um `<Scene3DSlot>` (div no DOM) e a cena é renderizada recortada naquela área. Um só contexto WebGL para a página toda.
- `Scene3DRoot` e todas as cenas ficam num **chunk lazy** (`React.lazy`), carregado com `requestIdleCallback` **após o LCP**. Até lá (e se o 3D for negado), `Scene3DSlot` mostra o **fallback** em CSS/SVG (`MorphBlob`) no mesmo tamanho → zero CLS e troca com cross-fade.
- Loop de render (`frameloop`) ligado só enquanto alguma cena está visível (`IntersectionObserver` nos slots); cenas fora da viewport não renderizam.
- `dpr={[1, tier === 'high' ? 2 : 1.5]}`; `antialias` só em desktop.
- Pausar render quando a aba não está visível (`visibilitychange`).

### Decisão 3D vs fallback (`useDeviceTier`)

| Condição | Resultado |
|---|---|
| `prefers-reduced-motion: reduce` | fallback **estático** |
| Sem WebGL / `navigator.connection.saveData` | fallback animado (CSS) |
| `deviceMemory ≤ 2` ou `hardwareConcurrency ≤ 4` | tier `low` → fallback animado |
| Mobile restante | tier `mid` → 3D com geometria reduzida |
| Desktop | tier `high` → 3D completo |

## Cenas 3D

### 1. `EmotionBlob` (Hero) — "as emoções têm forma, e ela muda"

- Esfera (`IcosahedronGeometry`, detalhe 64 desktop / 24 mobile) com material de distorção orgânica (`MeshDistortMaterial` ou shader próprio com noise simplex) e **gradiente multicolor** da paleta (coral → rose → lilac → sky) via shader de cor por normal/posição + leve `iridescence`/fresnel.
- 3–5 esferas pequenas flutuando ao redor (`<Float>`), cada uma numa cor da paleta.
- **Interações:**
  - Desktop: blob se inclina e o "olhar" segue o ponteiro (lerp suave); hover aumenta a distorção.
  - Mobile: **arrastar com o dedo gira o blob** (com inércia), **tocar** gera uma "onda" (pulso de distorção) e troca o tom dominante. Scroll da página: o blob sobe e encolhe levemente (parallax).
  - Não usar giroscópio (exige permissão no iOS e é cansativo).
- Calma por padrão: velocidade de distorção baixa (respiração ~ 6s por ciclo), coerente com o tema.

### 2. `PatternKnot` (Como funciona) — "entender não basta: transformar"

- Metáfora de **esquemas/padrões emaranhados que se desfazem**.
- Duas `TubeGeometry` com o **mesmo número de segmentos**: uma sobre uma curva de **nó toroidal** (p=2, q=3) e outra sobre um **círculo** simples. A segunda é registrada como `morphAttributes.position` da primeira; `morphTargetInfluences[0]` = progresso do scroll da seção (0 → 1) via `useScroll` do Motion.
- Material: gradiente lilac → mint conforme o progresso (do "tenso" para o "fluido"); rotação lenta contínua.
- Sincronizado com `ScrollWords`: quando a frase "e não apenas a explicar o que já sabe" completa, o nó vira um anel limpo e dá um pequeno "respiro" (scale 1 → 1.05 → 1).
- Interação: arrastar gira (desktop e mobile).

### 3. `ConfettiOrbs` (Sinais) — sutil

- Pequenas esferas instanciadas (`InstancedMesh`, ≤ 30) que sobem suavemente a partir do item marcado e desaparecem. Em fallback: partículas CSS.

## Movimento reduzido

Com `prefers-reduced-motion: reduce` (via `MotionConfig reducedMotion="user"` + hook):

- Entradas viram **só fade** (sem translate/scale).
- Sem parallax, sem tilt, sem cursor seguidor, sem `Magnetic`, sem gradiente animado.
- `ScrollWords` mostra texto já totalmente visível.
- 3D substituído por imagem estática (render pré-gerado do blob em PNG/AVIF).
- Sticky cards viram lista normal.
