import { getConsent } from './consent';

/**
 * Google Tag Manager (GTM-NZ67L6QV) com Consent Mode v2 (LGPD).
 * O GTM e o "consent default" (negado) ficam no index.html; aqui só enviamos o
 * "consent update" do aviso de cookies e os eventos da página ao dataLayer.
 * As tags (GA4 G-HYM64H7RVD etc.) são configuradas no painel do GTM.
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

const enabled = () => import.meta.env.PROD || import.meta.env.VITE_ANALYTICS_IN_DEV === 'true';

/** O gtag() do index.html; recriado aqui se faltar (ex.: testes). */
function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params -- o Consent Mode exige o objeto `arguments`
      window.dataLayer!.push(arguments);
    };
  }
  window.gtag(...args);
}

function consentUpdate(value: 'granted' | 'denied') {
  gtag('consent', 'update', {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
}

/** "Aceitar" no aviso de cookies: libera as tags do GTM. */
export function grantAnalyticsConsent() {
  if (!enabled() || typeof window === 'undefined') return;
  consentUpdate('granted');
}

/** Quando a pessoa retira o consentimento: bloqueia as tags e apaga os cookies do Google. */
export function revokeAnalyticsConsent() {
  if (typeof window === 'undefined') return;
  consentUpdate('denied');
  const domain = location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!/^(_ga|_gcl|_gid)/.test(name)) continue;
    for (const d of ['', `; domain=${domain}`, `; domain=.${domain}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }
  }
}

/** Envia o evento ao dataLayer no formato do GTM: { event, ...params } (gatilho "Evento personalizado"). */
export function track<E extends AnalyticsEvent>(
  event: E,
  ...[params]: EventMap[E] extends Record<string, never> ? [] : [EventMap[E]]
) {
  if (typeof window === 'undefined') return;
  if (import.meta.env.DEV) console.debug('[analytics]', event, params ?? {});
  if (!enabled() || getConsent() !== 'granted') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
