import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

/** false no HTML pré-renderizado e na hidratação; true depois, no navegador. */
export function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
