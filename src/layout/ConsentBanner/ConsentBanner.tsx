import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { site } from '@/content/site';
import { grantAnalyticsConsent, revokeAnalyticsConsent } from '@/lib/analytics';
import { useIsClient } from '@/hooks/useIsClient';
import { setConsent, useConsent } from '@/lib/consent';
import { Container } from '@/ui/Container';

/**
 * Aviso de cookies (LGPD): as tags do GTM só são liberadas depois do "Aceitar" (Consent Mode).
 * Também aplica a escolha salva em visitas seguintes.
 */
export function ConsentBanner() {
  const consent = useConsent();
  // Só no navegador: o texto do aviso não entra no HTML pré-renderizado (que buscadores e IAs leem).
  const isClient = useIsClient();
  const wasGranted = useRef(false);

  useEffect(() => {
    if (consent === 'granted') {
      wasGranted.current = true;
      grantAnalyticsConsent();
    } else if (consent === 'denied' && wasGranted.current) {
      wasGranted.current = false;
      revokeAnalyticsConsent();
    }
  }, [consent]);

  return (
    <AnimatePresence>
      {isClient && consent === null && (
        <m.section
          aria-labelledby="consent-title"
          className="pb-safe fixed inset-x-0 bottom-0 z-[48] px-3 pt-3 sm:px-4"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '110%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 30, delay: 0.8 }}
        >
          <Container className="bg-ink text-cream flex flex-col gap-4 rounded-[var(--radius-md)] p-5 shadow-[0_20px_50px_-15px_rgba(42,30,63,0.6)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
            <div className="flex flex-col gap-1">
              <h2 id="consent-title" className="font-display text-lg font-semibold">
                {site.consent.title}
              </h2>
              <p className="text-cream/80 text-sm leading-relaxed">{site.consent.text}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <m.button
                type="button"
                onClick={() => setConsent('denied')}
                whileTap={{ scale: 0.95 }}
                className="ring-cream/30 hover:ring-cream/60 min-h-12 flex-1 rounded-full px-5 font-semibold ring-2 transition-shadow sm:flex-none"
              >
                {site.consent.reject}
              </m.button>
              <m.button
                type="button"
                onClick={() => setConsent('granted')}
                whileTap={{ scale: 0.95 }}
                className="bg-coral text-ink hover:bg-coral-deep min-h-12 flex-1 rounded-full px-6 font-semibold transition-colors sm:flex-none"
              >
                {site.consent.accept}
              </m.button>
            </div>
          </Container>
        </m.section>
      )}
    </AnimatePresence>
  );
}
