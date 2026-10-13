import { grantAnalyticsConsent, revokeAnalyticsConsent, track } from './analytics';
import { CONSENT_KEY, getConsent, setConsent } from './consent';

describe('consentimento', () => {
  beforeEach(() => localStorage.clear());

  it('começa sem escolha e guarda aceitar/recusar', () => {
    expect(getConsent()).toBeNull();
    setConsent('granted');
    expect(localStorage.getItem(CONSENT_KEY)).toBe('granted');
    setConsent('denied');
    expect(getConsent()).toBe('denied');
    setConsent(null);
    expect(getConsent()).toBeNull();
  });
});

describe('GTM', () => {
  beforeEach(() => {
    localStorage.clear();
    window.dataLayer = [];
    delete window.gtag;
    vi.stubEnv('VITE_ANALYTICS_IN_DEV', 'true');
  });

  afterAll(() => {
    vi.unstubAllEnvs();
    delete window.dataLayer;
    delete window.gtag;
  });

  it('não envia nada sem consentimento', () => {
    track('whatsapp_click', { cta_location: 'hero' });
    setConsent('denied');
    track('whatsapp_click', { cta_location: 'hero' });
    expect(window.dataLayer).toEqual([]);
  });

  it('envia o evento ao dataLayer no formato do GTM depois do aceite', () => {
    setConsent('granted');
    track('whatsapp_click', { cta_location: 'hero' });
    track('signs_start');
    expect(window.dataLayer).toEqual([
      { event: 'whatsapp_click', cta_location: 'hero' },
      { event: 'signs_start' },
    ]);
  });

  it('em dev não envia nada sem VITE_ANALYTICS_IN_DEV', () => {
    vi.stubEnv('VITE_ANALYTICS_IN_DEV', 'false');
    setConsent('granted');
    track('whatsapp_click', { cta_location: 'hero' });
    grantAnalyticsConsent();
    expect(window.dataLayer).toEqual([]);
  });

  it('aceitar e recusar enviam o consent update', () => {
    grantAnalyticsConsent();
    revokeAnalyticsConsent();
    const updates = window.dataLayer!.map((args) => Array.from(args as ArrayLike<unknown>));
    expect(updates).toEqual([
      ['consent', 'update', expect.objectContaining({ analytics_storage: 'granted' })],
      ['consent', 'update', expect.objectContaining({ analytics_storage: 'denied' })],
    ]);
  });
});
