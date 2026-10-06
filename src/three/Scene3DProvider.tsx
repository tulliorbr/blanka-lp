import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import { Scene3DContext, type SlotEntry } from './context';

// Chunk separado: three.js nunca entra no bundle inicial.
const Scene3DRoot = lazy(() => import('./Scene3DRoot'));

function whenIdle(cb: () => void): () => void {
  let idleId: number | undefined;
  let timeoutId: number | undefined;
  const schedule = () => {
    if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(cb, { timeout: 2500 });
    else timeoutId = globalThis.setTimeout(cb, 800) as unknown as number;
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
  return () => {
    window.removeEventListener('load', schedule);
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
    if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
  };
}

/** Decide 3D vs fallback e monta o canvas único depois do carregamento da página. */
export function Scene3DProvider({ children }: { children: ReactNode }) {
  const tier = useDeviceTier();
  const enabled = tier === 'mid' || tier === 'high';
  const [slots, setSlots] = useState<SlotEntry[]>([]);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    return whenIdle(() => setMount(true));
  }, [enabled]);

  const register = useCallback((entry: SlotEntry) => {
    setSlots((prev) => [...prev.filter((s) => s.id !== entry.id), entry]);
    return () => setSlots((prev) => prev.filter((s) => s.id !== entry.id));
  }, []);

  const value = useMemo(
    () => ({ tier, enabled, ready: enabled && ready, register }),
    [tier, enabled, ready, register],
  );

  return (
    <Scene3DContext.Provider value={value}>
      {children}
      {enabled && mount && (
        <Suspense fallback={null}>
          <Scene3DRoot slots={slots} tier={tier} onReady={() => setReady(true)} />
        </Suspense>
      )}
    </Scene3DContext.Provider>
  );
}
