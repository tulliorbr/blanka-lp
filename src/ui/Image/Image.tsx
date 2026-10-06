import { cn } from '@/lib/cn';

export interface ImageProps {
  /** Caminho sem extensão: gera AVIF/WebP com fallback JPG (ex.: '/images/blanka'). */
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** Imagem responsiva com dimensões fixas (CLS zero). */
export function Image({ src, alt, width, height, sizes, priority, className }: ImageProps) {
  return (
    <picture>
      <source srcSet={`${src}.avif`} type="image/avif" sizes={sizes} />
      <source srcSet={`${src}.webp`} type="image/webp" sizes={sizes} />
      <img
        src={`${src}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={cn('h-full w-full object-cover', className)}
      />
    </picture>
  );
}
