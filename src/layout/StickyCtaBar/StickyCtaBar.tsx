import { useEffect, useState } from 'react';
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react';
import { useConsent } from '@/lib/consent';
import { CtaButton } from '@/ui/CtaButton';

/** Só no celular: CTA fixo no rodapé depois do Hero; some quando o bloco final aparece. */
export function StickyCtaBar({ hideWhenVisibleId = 'contato' }: { hideWhenVisibleId?: string }) {
  const { scrollY } = useScroll();
  const [pastHero, setPastHero] = useState(false);
  const [endVisible, setEndVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => setPastHero(y > window.innerHeight * 0.85));

  useEffect(() => {
    const target = document.getElementById(hideWhenVisibleId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setEndVisible(entry.isIntersecting), {
      threshold: 0.01,
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hideWhenVisibleId]);

  // Enquanto o aviso de cookies está aberto, ele ocupa o rodapé da tela.
  const consentPending = useConsent() === null;
  const visible = pastHero && !endVisible && !consentPending;

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          className="pb-safe fixed inset-x-0 bottom-0 z-40 px-4 md:hidden"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        >
          <CtaButton location="sticky-mobile" fullWidthOnMobile />
        </m.div>
      )}
    </AnimatePresence>
  );
}
