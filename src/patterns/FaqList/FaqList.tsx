import { useId, useState } from 'react';
import { m } from 'motion/react';
import type { FaqItem } from '@/content/faq';
import { cn } from '@/lib/cn';
import { Reveal, Stagger } from '@/motion/Reveal';
import { spring } from '@/motion/presets';

export interface FaqListProps {
  items: FaqItem[];
}

/**
 * Acordeão de perguntas. As respostas ficam SEMPRE no HTML (só recolhidas visualmente),
 * para buscadores e assistentes de IA lerem tudo, inclusive as fechadas.
 */
export function FaqList({ items }: FaqListProps) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  return (
    <Stagger as="ul" gap={0.06} className="flex flex-col gap-3">
      {items.map((item) => (
        <Reveal key={item.id} as="li" preset="fadeUp">
          <FaqRow
            item={item}
            open={open === item.id}
            onToggle={() => setOpen(open === item.id ? null : item.id)}
          />
        </Reveal>
      ))}
    </Stagger>
  );
}

function FaqRow({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const panelId = useId();
  return (
    <div
      className={cn(
        'rounded-[var(--radius-md)] ring-2 transition-[background-color,box-shadow] duration-300',
        open ? 'bg-paper ring-lilac' : 'bg-paper/60 hover:ring-lilac/60 ring-transparent',
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-14 w-full items-center justify-between gap-4 p-4 text-left font-sans text-base font-semibold sm:p-5 sm:text-lg"
        >
          {item.question}
          <m.span
            aria-hidden="true"
            className="bg-lilac text-ink grid size-8 shrink-0 place-items-center rounded-full"
            animate={{ rotate: open ? 45 : 0 }}
            transition={spring.bouncy}
          >
            {/* SVG em vez do caractere "+": a fonte deslocava o sinal para baixo do centro. */}
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </m.span>
        </button>
      </h3>
      {/* grid 0fr → 1fr: anima a altura sem medir o conteúdo */}
      <div
        id={panelId}
        role="region"
        aria-label={item.question}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-400 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <p className="text-ink-soft max-w-[65ch] px-4 pb-5 leading-relaxed sm:px-5">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
