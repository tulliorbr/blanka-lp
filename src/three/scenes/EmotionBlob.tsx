import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera } from '@react-three/drei';
import { IcosahedronGeometry, MathUtils, type Mesh } from 'three';
import { toneHex } from '@/lib/tones';
import { pulseAmount } from '../context';
import { createGooMaterial, type GooMaterial } from '../materials/gooMaterial';
import type { SceneProps } from './types';

const orbs = [
  { position: [1.55, 1.05, -0.4], color: toneHex.sun, size: 0.2 },
  { position: [-1.6, 0.7, 0.2], color: toneHex.mint, size: 0.16 },
  { position: [-1.3, -1.2, -0.3], color: toneHex.coral, size: 0.18 },
  { position: [1.35, -1.25, 0.4], color: toneHex.lilac, size: 0.13 },
] as const;

/** Hero — "as emoções têm forma, e ela muda". Arrastar gira, tocar pulsa e muda a cor. */
export function EmotionBlob({ interactionRef, tier }: SceneProps) {
  const mesh = useRef<Mesh>(null);
  const appear = useRef(0.6);
  const lastPulse = useRef(-Infinity);
  const shiftTarget = useRef(0);
  const mobile = tier !== 'high';

  // Celular: menos vértices (o shader é por vértice) e menos esferas.
  const geometry = useMemo(() => new IcosahedronGeometry(1.35, mobile ? 28 : 56), [mobile]);
  const material = useMemo(() => createGooMaterial(), []);
  const visibleOrbs = mobile ? orbs.slice(0, 3) : orbs;

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((state, delta) => {
    const interaction = interactionRef.current;
    const m = mesh.current;
    if (!m) return;
    const now = performance.now();
    const pulse = pulseAmount(interaction.pulseAt, now);
    const u = (m.material as GooMaterial).uniforms;

    // Cada toque gira a paleta um pouco (troca o tom dominante com suavidade).
    if (interaction.pulseAt !== lastPulse.current) {
      lastPulse.current = interaction.pulseAt;
      if (Number.isFinite(interaction.pulseAt)) shiftTarget.current += 0.25;
    }
    u.uShift.value = MathUtils.damp(u.uShift.value, shiftTarget.current, 2.5, delta);
    u.uTime.value = state.clock.elapsedTime;

    appear.current = MathUtils.damp(appear.current, 1, 3, delta);
    m.scale.setScalar(appear.current * (1 + pulse * 0.08));

    interaction.spin *= Math.pow(0.04, delta); // inércia
    m.rotation.y += delta * 0.16 + interaction.spin * delta * 6;
    m.rotation.x = MathUtils.damp(m.rotation.x, interaction.pointer.y * 0.35, 3, delta);
    m.position.x = MathUtils.damp(m.position.x, interaction.pointer.x * 0.15, 3, delta);

    // Respiração lenta + agitação ao passar o mouse ou tocar.
    const breath = Math.sin(state.clock.elapsedTime * 1.05) * 0.03;
    const target = 0.2 + breath + (interaction.hover ? 0.06 : 0) + pulse * 0.16;
    u.uAmp.value = MathUtils.damp(u.uAmp.value, target, 4, delta);
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5.6]} fov={42} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={1.8} />
      <mesh ref={mesh} geometry={geometry} material={material} />
      {visibleOrbs.map((orb, i) => (
        <Float key={i} speed={1.4 + i * 0.3} rotationIntensity={0.6} floatIntensity={1.4}>
          <mesh position={orb.position as unknown as [number, number, number]}>
            <sphereGeometry args={[orb.size, mobile ? 16 : 24, mobile ? 16 : 24]} />
            <meshStandardMaterial color={orb.color} roughness={0.4} />
          </mesh>
        </Float>
      ))}
    </>
  );
}
