import type { CSSProperties } from 'react';
import type { ColorTone } from '@/content/types';
import { cn } from '@/lib/cn';
import { toneHex } from '@/lib/tones';

export interface MorphBlobProps {
  /** Cores do gradiente (2 ou mais). */
  tones?: ColorTone[];
  animated?: boolean;
  blur?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Blob orgânico em CSS que muda de forma em loop. Decoração e fallback do 3D. */
export function MorphBlob({
  tones = ['coral', 'rose', 'lilac', 'sky'],
  animated = true,
  blur = false,
  className,
  style,
}: MorphBlobProps) {
  const stops = tones.map((t) => toneHex[t]).join(', ');

  // Versão desfocada: brilho em gradiente radial que só se desloca.
  // (filter: blur + border-radius animado obrigaria a repintar o desfoque a cada quadro.)
  if (blur) {
    const [inner, outer = inner] = tones.map((t) => toneHex[t]);
    return (
      <div
        aria-hidden="true"
        className={cn('aspect-square rounded-full', animated && 'animate-drift', className)}
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, ${inner} 0%, ${outer}99 35%, transparent 70%)`,
          ...style,
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'aspect-square rounded-[60%_40%_30%_70%/60%_30%_70%_40%]',
        animated && 'animate-blob',
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65), transparent 40%), linear-gradient(135deg, ${stops})`,
        ...style,
      }}
    />
  );
}
