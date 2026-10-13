# 02 · Arquitetura

## Stack

| Camada | Escolha | Por quê |
|---|---|---|
| Build | **Vite** | Rápido, saída estática, code-splitting simples |
| UI | **React 19 + TypeScript (strict)** | Requisito; tipagem do conteúdo e das props |
| Estilo | **Tailwind CSS v4** + tokens em CSS (`@theme`) | Tokens únicos para cor/tipo/espaço; utilitários mobile-first |
| Animação | **Motion** (`motion/react`) | Animações declarativas, gestos (tap/drag/hover), scroll-linked, `useReducedMotion` |
| 3D | **@react-three/fiber + @react-three/drei + three** | 3D declarativo em React, componentizável |
| Scroll suave | **Lenis** (apenas desktop) | Scroll fluido sincronizado com animações; no mobile, scroll nativo |
| Ícones | **lucide-react** | Leves, tree-shakeable |
| Componentes isolados | **Storybook** | Desenvolver e revisar cada componente fora da página |
| Testes | **Vitest + Testing Library**; **Playwright** (e2e + screenshots mobile) | |
| Qualidade | ESLint (flat config) + Prettier + `tsc --noEmit` no CI | |
| Analytics | **Google Tag Manager** (GA4 dentro dele) com Consent Mode v2 | Escolha da Blanka; as tags só gravam cookies após o aceite (LGPD) |
| Deploy | **Vercel** ou **Netlify** (estático) | Preview por PR |

Gerenciador de pacotes: **npm** (pnpm não estava disponível no ambiente). Node 24 (`.nvmrc`).

## Princípios de componentização

1. **Conteúdo ≠ apresentação.** Texto, listas, links e cores-por-item vêm de `src/content/`. Seções recebem dados por import tipado; componentes de UI recebem tudo por props. Nenhum texto visível hardcoded em JSX (exceto `aria-*` genéricos).
2. **Camadas com dependência em um só sentido:**
   ```
   sections  →  patterns  →  ui / motion / three  →  hooks / lib / tokens
   ```
   Uma camada nunca importa de uma camada acima. `ui` não conhece `content`.
3. **Comportamento de animação separado da aparência.** `Reveal`, `Stagger`, `TiltCard`, `Magnetic` são wrappers reutilizáveis; `Card` não sabe que é animado.
4. **Um componente por pasta**, com seus artefatos:
   ```
   Button/
     Button.tsx
     Button.stories.tsx
     Button.test.tsx
     index.ts
   ```
5. **Componentes pequenos**: alvo ≤ 150 linhas. Passou disso, extrair subcomponentes.
6. **Variantes por props tipadas** (`variant`, `size`, `tone`) — usar `cva` (class-variance-authority) + `cn()` (clsx + tailwind-merge).
7. **3D isolado** em `src/three/`, carregado via `React.lazy`. Nenhuma seção importa `three` diretamente — usa `<Scene3DSlot>`.

## Estrutura de pastas

```
blanka-lp/
├─ public/
│  ├─ images/            # fotos otimizadas (AVIF/WebP + fallback JPG)
│  ├─ og-image.jpg       # 1200x630
│  └─ favicon.svg
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx            # compõe Layout + seções na ordem
│  ├─ content/           # FONTE ÚNICA de texto (tipado)
│  │  ├─ types.ts
│  │  ├─ site.ts         # nome, CRP, contatos, booking, nav, SEO
│  │  ├─ hero.ts
│  │  ├─ about.ts
│  │  ├─ pains.ts
│  │  ├─ howItWorks.ts
│  │  ├─ education.ts
│  │  └─ signs.ts
│  ├─ sections/          # 1 pasta por seção da página
│  │  ├─ Hero/
│  │  ├─ About/
│  │  ├─ Pains/
│  │  ├─ HowItWorks/
│  │  ├─ Education/
│  │  ├─ Signs/
│  │  └─ FinalCta/
│  ├─ patterns/          # composições reutilizáveis (≥ 2 componentes de ui)
│  │  ├─ SectionHeader/
│  │  ├─ PainCard/
│  │  ├─ StackedCards/
│  │  ├─ Timeline/
│  │  ├─ SignsChecklist/
│  │  ├─ InfoChips/
│  │  └─ QuoteHighlight/
│  ├─ ui/                # átomos sem conhecimento de conteúdo
│  │  ├─ Button/  CtaButton/  Container/  Section/  Heading/  Text/
│  │  ├─ Pill/  Chip/  Card/  Icon/  Image/  Divider/  VisuallyHidden/
│  ├─ motion/            # wrappers e primitivas de animação
│  │  ├─ Reveal/  Stagger/  SplitText/  ScrollWords/  CountUp/
│  │  ├─ TiltCard/  Magnetic/  Parallax/  DrawPath/  presets.ts
│  ├─ three/             # tudo que usa three.js (chunk lazy)
│  │  ├─ Scene3DRoot.tsx       # <Canvas> único + <View.Port>
│  │  ├─ Scene3DSlot.tsx       # placeholder DOM + fallback (fica no chunk principal)
│  │  ├─ scenes/
│  │  │  ├─ EmotionBlob/
│  │  │  ├─ PatternKnot/
│  │  │  └─ ConfettiOrbs/
│  │  ├─ materials/
│  │  └─ fallbacks/            # versões CSS/SVG das cenas
│  ├─ layout/
│  │  ├─ Header/  MobileMenu/  Footer/  StickyCtaBar/  ScrollProgress/  SkipLink/
│  ├─ hooks/
│  │  ├─ useMediaQuery.ts  useDeviceTier.ts  usePrefersReducedMotion.ts
│  │  ├─ useActiveSection.ts  useScrollDirection.ts  useIdle.ts
│  ├─ lib/
│  │  ├─ booking.ts      # monta URL do WhatsApp/agenda a partir de site.ts
│  │  ├─ analytics.ts    # GA4 após consentimento; track('whatsapp_click', { cta_location })
│  │  ├─ cn.ts
│  │  └─ webgl.ts        # detecção de suporte WebGL
│  └─ styles/
│     ├─ tokens.css      # @theme do Tailwind (ver 03-design-system.md)
│     └─ globals.css
├─ .storybook/
├─ e2e/                  # Playwright
├─ index.html            # meta tags SEO/OG estáticas + JSON-LD
└─ package.json
```

## Tipos de conteúdo (`src/content/types.ts`)

```ts
export type ColorTone = 'coral' | 'lilac' | 'sun' | 'sky' | 'rose' | 'mint';
export type IconName = keyof typeof import('lucide-react').icons;

export interface CtaContent { label: string; location: CtaLocation }
export type CtaLocation = 'header' | 'hero' | 'pains' | 'signs' | 'final' | 'sticky-mobile';

export interface PainPoint {
  id: string;
  title: string;
  description: string;
  tone: ColorTone;
  icon: IconName;
}

export interface TimelineItem {
  id: string;
  title: string;
  detail?: string;
  status?: 'done' | 'in-progress';
  highlight?: { value: number; suffix: string; label: string }; // ex.: 4 anos
}

export interface Sign { id: string; text: string }

export type BookingConfig =
  | { kind: 'whatsapp'; phone: string; message: string }
  | { kind: 'url'; href: string };
```

## Composição da página (`App.tsx`)

```tsx
<Layout>                       {/* Header, ScrollProgress, StickyCtaBar, Footer, SkipLink */}
  <Scene3DProvider>            {/* decide 3D vs fallback; monta Scene3DRoot lazy */}
    <Hero />
    <About />
    <Pains />
    <HowItWorks />
    <Education />
    <Signs />
    <FinalCta />
  </Scene3DProvider>
</Layout>
```

## Convenções

- Nomes de componentes/arquivos em **inglês** (código); conteúdo em **português**.
- Exports nomeados; `index.ts` por pasta; alias `@/` → `src/`.
- Commits no padrão Conventional Commits.
- CI (GitHub Actions): `lint` → `typecheck` → `test` → `build` → Lighthouse CI (mobile) no preview.
