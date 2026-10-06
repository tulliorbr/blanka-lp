import { toneHex } from '@/lib/tones';

/** Iluminação quente compartilhada pelas cenas. */
export function Lights() {
  return (
    <>
      <hemisphereLight args={['#fff7ee', toneHex.lilac, 1.1]} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff3e6" />
      <pointLight position={[-4, -2, 3]} intensity={30} color={toneHex.sky} />
      <pointLight position={[4, -3, 2]} intensity={22} color={toneHex.coral} />
    </>
  );
}
