import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import {
  Color,
  Curve,
  MathUtils,
  TubeGeometry,
  Vector3,
  type Mesh,
  type MeshPhysicalMaterial,
} from 'three';
import { toneHex } from '@/lib/tones';
import { Lights } from './Lights';
import type { SceneProps } from './types';

/** Nó toroidal (p, q): os padrões emaranhados. */
class TorusKnotCurve extends Curve<Vector3> {
  constructor(
    private p = 2,
    private q = 3,
    private R = 1.05,
    private r = 0.45,
  ) {
    super();
  }
  getPoint(t: number, target = new Vector3()) {
    const a = t * Math.PI * 2;
    const k = this.R + this.r * Math.cos(this.q * a);
    return target.set(
      k * Math.cos(this.p * a),
      k * Math.sin(this.p * a),
      this.r * Math.sin(this.q * a),
    );
  }
}

/** Anel simples: o padrão transformado. */
class RingCurve extends Curve<Vector3> {
  constructor(private R = 1.35) {
    super();
  }
  getPoint(t: number, target = new Vector3()) {
    const a = t * Math.PI * 2;
    return target.set(this.R * Math.cos(a), this.R * Math.sin(a), 0);
  }
}

const tense = new Color(toneHex.lilac);
const calm = new Color(toneHex.mint);

/** "Entender não basta": o nó se desfaz em anel conforme o scroll da seção. */
export function PatternKnot({ interactionRef, progress, tier }: SceneProps) {
  const mesh = useRef<Mesh>(null);
  const material = useRef<MeshPhysicalMaterial>(null);
  const current = useRef(0);

  const geometry = useMemo(() => {
    const tubular = tier === 'high' ? 420 : 220;
    const radial = tier === 'high' ? 20 : 12;
    // Mesma contagem de segmentos → mesma quantidade de vértices → morph direto.
    const knot = new TubeGeometry(new TorusKnotCurve(), tubular, 0.17, radial, true);
    const ring = new TubeGeometry(new RingCurve(), tubular, 0.17, radial, true);
    knot.morphAttributes.position = [ring.attributes.position];
    knot.morphAttributes.normal = [ring.attributes.normal];
    ring.dispose();
    return knot;
  }, [tier]);

  useLayoutEffect(() => {
    mesh.current?.updateMorphTargets();
  }, [geometry]);

  useFrame((state, delta) => {
    const interaction = interactionRef.current;
    const m = mesh.current;
    if (!m?.morphTargetInfluences) return;
    const target = MathUtils.clamp(progress?.get() ?? 0, 0, 1);
    current.current = MathUtils.damp(current.current, target, 4, delta);
    const p = current.current;
    m.morphTargetInfluences[0] = p;

    interaction.spin *= Math.pow(0.04, delta);
    m.rotation.z += delta * (0.25 - p * 0.15) + interaction.spin * delta * 6;
    const tiltTarget = MathUtils.lerp(0.6, 0.15, p) + interaction.pointer.y * 0.25;
    m.rotation.x = MathUtils.damp(m.rotation.x, tiltTarget, 3, delta);
    m.rotation.y = MathUtils.damp(m.rotation.y, interaction.pointer.x * 0.3, 3, delta);

    // Ao completar a transformação, um pequeno "respiro".
    const breath = p > 0.95 ? Math.sin(state.clock.elapsedTime * 1.6) * 0.03 : 0;
    m.scale.setScalar(1 + breath);

    material.current?.color.lerpColors(tense, calm, p);
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
      <Lights />
      <mesh ref={mesh} geometry={geometry}>
        <meshPhysicalMaterial
          ref={material}
          color={toneHex.lilac}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.15}
          sheen={0.6}
          sheenColor={toneHex.rose}
        />
      </mesh>
    </>
  );
}
