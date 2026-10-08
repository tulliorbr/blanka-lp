import { cn } from '@/lib/cn';

export interface ImageProps {
  /** Caminho sem extensão: gera AVIF/WebP com fallback JPG (ex.: '/images/blanka'). */
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  /** Larguras menores geradas como `${src}-${w}.avif/.webp` (o arquivo sem sufixo é a maior). */
  widths?: number[];
  /** Largura do arquivo sem sufixo (padrão: width). */
  fullWidth?: number;
  priority?: boolean;
  className?: string;
}

/** Imagem responsiva com dimensões fixas (CLS zero). */
export function Image({
  src,
  alt,
  width,
  height,
  sizes,
  widths = [],
  fullWidth = width,
  priority,
  className,
}: ImageProps) {
  const srcSet = (ext: string) =>
    widths.length
      ? [...widths.map((w) => `${src}-${w}.${ext} ${w}w`), `${src}.${ext} ${fullWidth}w`].join(', ')
      : `${src}.${ext}`;
  return (
    <picture>
      <source srcSet={srcSet('avif')} type="image/avif" sizes={sizes} />
      <source srcSet={srcSet('webp')} type="image/webp" sizes={sizes} />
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
