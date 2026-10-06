import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei';
import { Color, Object3D, type InstancedMesh } from 'three';
import { toneHex, toneOrder } from '@/lib/tones';
import type { SceneProps } from './types';

const COUNT = 28;
const LIFE = 1.8;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  born: number;
}

/** Esferas suaves que sobem quando um sinal é marcado. */
export function ConfettiOrbs({ interactionRef }: SceneProps) {
  const mesh = useRef<InstancedMesh>(null);
  const lastPulse = useRef(-Infinity);
  const dummy = useMemo(() => new Object3D(), []);
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: COUNT }, () => ({ x: 0, y: 0, vx: 0, vy: 0, size: 0, born: -Infinity })),
    [],
  );

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const c = new Color();
    for (let i = 0; i < COUNT; i++)
      m.setColorAt(i, c.set(toneHex[toneOrder[i % toneOrder.length]]));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    const interaction = interactionRef.current;
    const m = mesh.current;
    if (!m) return;
    const now = state.clock.elapsedTime;
    const { width, height } = state.viewport;

    if (interaction.pulseAt !== lastPulse.current) {
      lastPulse.current = interaction.pulseAt;
      // Reaproveita 9 partículas por pulso.
      const free = particles
        .map((p, i) => ({ p, i }))
        .sort((a, b) => a.p.born - b.p.born)
        .slice(0, 9);
      for (const { p } of free) {
        p.x = (Math.random() - 0.5) * width * 0.8;
        p.y = -height / 2;
        p.vx = (Math.random() - 0.5) * 30;
        p.vy = height * (0.45 + Math.random() * 0.35);
        p.size = 6 + Math.random() * 10;
        p.born = now;
      }
    }

    particles.forEach((p, i) => {
      const age = now - p.born;
      const alive = age >= 0 && age < LIFE;
      if (alive) {
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        p.vy *= Math.pow(0.35, delta);
      }
      const fade = alive ? Math.sin((age / LIFE) * Math.PI) : 0;
      dummy.position.set(p.x, p.y, 0);
      dummy.scale.setScalar(p.size * fade);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <OrthographicCamera makeDefault position={[0, 0, 10]} zoom={1} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[2, 3, 5]} intensity={1.5} />
      <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial roughness={0.4} />
      </instancedMesh>
    </>
  );
}
