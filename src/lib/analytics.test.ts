import { track } from './analytics';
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

describe('track', () => {
  const gtag = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    gtag.mockClear();
    window.gtag = gtag;
  });

  afterAll(() => {
    delete window.gtag;
  });

  it('não envia nada sem consentimento', () => {
    track('whatsapp_click', { cta_location: 'hero' });
    setConsent('denied');
    track('whatsapp_click', { cta_location: 'hero' });
    expect(gtag).not.toHaveBeenCalled();
  });

  it('envia o evento com os parâmetros depois do aceite', () => {
    setConsent('granted');
    track('whatsapp_click', { cta_location: 'hero' });
    track('signs_start');
    expect(gtag).toHaveBeenCalledWith('event', 'whatsapp_click', { cta_location: 'hero' });
    expect(gtag).toHaveBeenCalledWith('event', 'signs_start', {});
  });
});
