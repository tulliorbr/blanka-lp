import { site } from '@/content/site';
import { getConsent } from './consent';

/**
 * Google Analytics 4, carregado SÓ depois do consentimento (LGPD).
 * Em dev nada é enviado (só aparece no console), a menos que
 * VITE_ANALYTICS_IN_DEV=true.
 */
type EventMap = {
  whatsapp_click: { cta_location: string };
  section_view: { section_id: string };
  /** Primeira vez que a pessoa marca um sinal nesta visita. */
  signs_start: Record<string, never>;
  /** Só a QUANTIDADE de sinais marcados, nunca quais. */
  signs_checked: { signs_count: number };
  menu_open: Record<string, never>;
  /** Clique num perfil (instagram, linkedin, tiktok) no rodapé. */
  social_click: { network: string };
};
export type AnalyticsEvent = keyof EventMap;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const enabled = import.meta.env.PROD || import.meta.env.VITE_ANALYTICS_IN_DEV === 'true';
let loaded = false;

/** Flag oficial do GA para desligar o envio: window["ga-disable-<ID>"] = true. */
function setGaDisabled(id: string, disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = disabled;
}

export function isAnalyticsLoaded() {
  return loaded;
}

/** Injeta o gtag.js (a mesma tag do painel do GA4). Idempotente. */
export function loadGoogleAnalytics(id = site.analytics.gaMeasurementId) {
  if (!enabled || typeof window === 'undefined' || !id) return;
  setGaDisabled(id, false); // reativa se a pessoa tinha recusado e aceitou de novo
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params -- o gtag exige o objeto `arguments`
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
}

/** Quando a pessoa retira o consentimento: para o envio e apaga os cookies _ga. */
export function disableGoogleAnalytics(id = site.analytics.gaMeasurementId) {
  setGaDisabled(id, true);
  const domain = location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!name.startsWith('_ga')) continue;
    for (const d of ['', `; domain=${domain}`, `; domain=.${domain}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }
  }
}

export function track<E extends AnalyticsEvent>(
  event: E,
  ...[params]: EventMap[E] extends Record<string, never> ? [] : [EventMap[E]]
) {
  if (typeof window === 'undefined') return;
  if (import.meta.env.DEV) console.debug('[analytics]', event, params ?? {});
  if (getConsent() !== 'granted' || !window.gtag) return;
  window.gtag('event', event, params ?? {});
}
