type EventName = 'cta_click' | 'section_view' | 'signs_checked' | 'menu_open';
type EventProps = Record<string, string | number>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
  }
}

/** Analytics sem cookies (Plausible). Sem script carregado, vira no-op. */
export function track(event: EventName, props?: EventProps) {
  if (typeof window === 'undefined') return;
  if (import.meta.env.DEV) console.debug('[analytics]', event, props ?? {});
  window.plausible?.(event, props ? { props } : undefined);
}
