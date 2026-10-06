import { useSyncExternalStore } from 'react';

/** null = a pessoa ainda não escolheu (mostra o aviso de cookies). */
export type ConsentState = 'granted' | 'denied' | null;

export const CONSENT_KEY = 'blanka-consent-v1';

const listeners = new Set<() => void>();
/** Usado quando o navegador bloqueia o localStorage. */
let memoryFallback: ConsentState = null;

export function getConsent(): ConsentState {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null; // modo privado/armazenamento bloqueado: trata como "não escolheu"
  }
}

export function setConsent(value: ConsentState) {
  try {
    if (value === null) localStorage.removeItem(CONSENT_KEY);
    else localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // sem armazenamento: a escolha vale só para esta visita
    memoryFallback = value;
  }
  listeners.forEach((l) => l());
}

function read(): ConsentState {
  return getConsent() ?? memoryFallback;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribe, read, () => null);
}
