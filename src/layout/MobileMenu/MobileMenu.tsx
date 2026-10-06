import { useEffect, useRef, type KeyboardEvent } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { site } from '@/content/site';
import { ease } from '@/motion/presets';
import { CtaButton } from '@/ui/CtaButton';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const origin = 'calc(100% - 2.75rem) 2.75rem';

/** Painel em tela cheia que se expande em círculo a partir do botão de menu. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const timer = window.setTimeout(
      () => panel.current?.querySelector<HTMLElement>('a')?.focus(),
      300,
    );
    const onEsc = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onEsc);
    return () => {
      root.style.overflow = '';
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onEsc);
    };
  }, [open, onClose]);

  // Mantém o foco dentro do menu (o botão de fechar fica no header, acima do painel).
  function trapFocus(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== 'Tab' || !panel.current) return;
    const focusables = panel.current.querySelectorAll<HTMLElement>('a, button');
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={trapFocus}
          className="bg-lilac fixed inset-0 z-[45] flex flex-col px-6 pt-28 pb-10 lg:hidden"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.6, ease: ease.inOut }}
        >
          <nav aria-label="Menu mobile" className="flex-1">
            <m.ul
              className="flex flex-col gap-2"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
            >
              {site.nav.map((item) => (
                <m.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } }}
                  transition={{ duration: 0.5, ease: ease.out }}
                >
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="font-display hover:text-paper block py-2 text-4xl font-semibold transition-colors sm:text-5xl"
                  >
                    {item.label}
                  </a>
                </m.li>
              ))}
            </m.ul>
          </nav>
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-4"
          >
            <CtaButton location="menu" variant="dark" fullWidthOnMobile />
            <p className="text-ink-soft text-sm font-medium">
              {site.name} · {site.crp}
            </p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
