import { useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import type { Sign } from '@/content/types';
import { track } from '@/lib/analytics';
import { Reveal, Stagger } from '@/motion/Reveal';
import { feedbackLevel } from './feedback';
import { SignItem } from './SignItem';

export interface SignsChecklistProps {
  items: Sign[];
  helper: string;
  feedback: { few: string; many: string };
  /** Renderizado junto da mensagem (ex.: frase de fechamento + CTA). */
  action?: ReactNode;
  /** Avisado a cada marcação (usado para disparar partículas). */
  onCheck?: (count: number) => void;
}

/**
 * Lista interativa de sinais. As respostas não são salvas:
 * o analytics recebe só que a pessoa usou a lista e QUANTOS sinais marcou, nunca quais.
 */
export function SignsChecklist({ items, helper, feedback, action, onCheck }: SignsChecklistProps) {
  const [checked, setChecked] = useState<ReadonlySet<string>>(new Set());
  const started = useRef(false);
  const level = feedbackLevel(checked.size);

  function toggle(id: string) {
    const next = new Set(checked);
    const adding = !next.has(id);
    if (adding) next.add(id);
    else next.delete(id);
    setChecked(next);
    if (adding) {
      onCheck?.(next.size);
      if (!started.current) {
        started.current = true;
        track('signs_start');
      }
      track('signs_checked', { signs_count: next.size });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-ink-soft text-sm">{helper}</p>
      <Stagger as="ul" gap={0.05} className="grid gap-3 md:grid-cols-2">
        {items.map((sign) => (
          <Reveal key={sign.id} as="li" preset="fadeUp">
            <SignItem
              text={sign.text}
              checked={checked.has(sign.id)}
              onToggle={() => toggle(sign.id)}
            />
          </Reveal>
        ))}
      </Stagger>

      {/*
        Mobile: a lista passa de uma tela, então a mensagem fica "grudada" no rodapé
        (acima do StickyCtaBar) enquanto a pessoa marca; ao fim da lista volta ao fluxo.
      */}
      <div
        aria-live="polite"
        className="sticky bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 md:static"
      >
        <AnimatePresence mode="wait" initial={false}>
          {level !== 'none' && (
            <m.div
              key={level}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="bg-ink text-cream rounded-[var(--radius-md)] p-4 shadow-[0_18px_40px_-14px_rgba(42,30,63,0.6)] sm:p-5 md:shadow-none"
            >
              <p className="font-display text-lg leading-snug sm:text-2xl">{feedback[level]}</p>
              <p className="text-cream/65 mt-1 text-xs font-semibold tracking-wide uppercase">
                {checked.size} de {items.length} sinais marcados
              </p>
            </m.div>
          )}
        </AnimatePresence>
      </div>
      {action}
    </div>
  );
}
