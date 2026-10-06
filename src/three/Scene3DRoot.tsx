import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor, View } from '@react-three/drei';
import type { DeviceTier } from '@/hooks/useDeviceTier';
import type { SceneName, SlotEntry } from './context';
import { EmotionBlob } from './scenes/EmotionBlob';
import { PatternKnot } from './scenes/PatternKnot';
import { ConfettiOrbs } from './scenes/ConfettiOrbs';
import type { SceneProps } from './scenes/types';

const scenes: Record<SceneName, (props: SceneProps) => React.JSX.Element> = {
  emotionBlob: EmotionBlob,
  patternKnot: PatternKnot,
  confettiOrbs: ConfettiOrbs,
};

interface Scene3DRootProps {
  slots: SlotEntry[];
  tier: DeviceTier;
  onReady: () => void;
}

/** Canvas WebGL único, fixo sobre a página; cada slot vira uma <View> recortada. */
export default function Scene3DRoot({ slots, tier, onReady }: Scene3DRootProps) {
  const anyVisible = useAnyVisible(slots);
  // Resolução adaptativa: começa no máximo do aparelho e cai se o FPS não segurar.
  const maxDpr = Math.min(window.devicePixelRatio || 1, tier === 'high' ? 2 : 1.75);
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      style={{ position: 'fixed', inset: 0, zIndex: 20, pointerEvents: 'none' }}
      dpr={dpr}
      // MSAA ligado também no celular: silhuetas lisas sobre o fundo claro.
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={anyVisible ? 'always' : 'never'}
      onCreated={onReady}
      aria-hidden="true"
    >
      <PerformanceMonitor
        bounds={() => [45, 58]}
        flipflops={3}
        onDecline={() => setDpr((d) => Math.max(1, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(maxDpr, d + 0.25))}
        onFallback={() => setDpr(1)}
      />
      {slots.map((slot) => {
        const Scene = scenes[slot.scene];
        return (
          <View key={slot.id} track={slot.ref as React.RefObject<HTMLElement>}>
            <Scene interactionRef={slot.interactionRef} progress={slot.progress} tier={tier} />
          </View>
        );
      })}
    </Canvas>
  );
}

/** Pausa o loop de render quando nenhuma cena está na tela. */
function useAnyVisible(slots: SlotEntry[]) {
  const [visible, setVisible] = useState<Set<string>>(new Set());

  useEffect(() => {
    const byElement = new Map<Element, string>();
    const observer = new IntersectionObserver((entries) => {
      setVisible((prev) => {
        const next = new Set(prev);
        for (const entry of entries) {
          const id = byElement.get(entry.target);
          if (!id) continue;
          if (entry.isIntersecting) next.add(id);
          else next.delete(id);
        }
        return next;
      });
    });
    for (const slot of slots) {
      if (!slot.ref.current) continue;
      byElement.set(slot.ref.current, slot.id);
      observer.observe(slot.ref.current);
    }
    return () => observer.disconnect();
  }, [slots]);

  return visible.size > 0;
}
