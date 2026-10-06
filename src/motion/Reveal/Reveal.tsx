import { createContext, useContext, type ReactNode } from 'react';
import { m } from 'motion/react';
import { revealTransition, revealVariants, type RevealPreset } from '@/motion/presets';

const StaggerContext = createContext(false);

export interface RevealProps {
  preset?: RevealPreset;
  delay?: number;
  once?: boolean;
  /** Fração visível necessária para disparar. */
  amount?: number;
  as?: 'div' | 'li' | 'span';
  className?: string;
  children: ReactNode;
}

/** Anima a entrada ao entrar na viewport. Dentro de <Stagger>, segue a orquestração do pai. */
export function Reveal({
  preset = 'fadeUp',
  delay = 0,
  once = true,
  amount = 0.3,
  as = 'div',
  className,
  children,
}: RevealProps) {
  const inStagger = useContext(StaggerContext);
  const Tag = m[as];
  const transition = { ...revealTransition, delay };

  if (inStagger) {
    return (
      <Tag className={className} variants={revealVariants[preset]} transition={transition}>
        {children}
      </Tag>
    );
  }
  return (
    <Tag
      className={className}
      variants={revealVariants[preset]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={transition}
    >
      {children}
    </Tag>
  );
}

export interface StaggerProps {
  gap?: number;
  delay?: number;
  amount?: number;
  as?: 'div' | 'ul' | 'ol';
  /** 'mount' anima ao montar (Hero); 'inView' ao entrar na tela. */
  trigger?: 'inView' | 'mount';
  className?: string;
  children: ReactNode;
}

/** Orquestra filhos <Reveal> em sequência. */
export function Stagger({
  gap = 0.08,
  delay = 0,
  amount = 0.2,
  as = 'div',
  trigger = 'inView',
  className,
  children,
}: StaggerProps) {
  const Tag = m[as];
  const variants = {
    hidden: {},
    visible: { transition: { staggerChildren: gap, delayChildren: delay } },
  };
  const triggerProps =
    trigger === 'mount'
      ? { animate: 'visible' }
      : { whileInView: 'visible', viewport: { once: true, amount } };
  return (
    <StaggerContext.Provider value>
      <Tag className={className} variants={variants} initial="hidden" {...triggerProps}>
        {children}
      </Tag>
    </StaggerContext.Provider>
  );
}
