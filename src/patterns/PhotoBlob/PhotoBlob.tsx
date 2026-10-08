import { m, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';
import { MorphBlob } from '@/motion/MorphBlob';
import { Image } from '@/ui/Image';

export interface PhotoBlobProps {
  src?: string;
  alt: string;
  /** Exibidas no placeholder enquanto não há foto. */
  initials: string;
  className?: string;
}

/** Retrato com máscara orgânica que muda de forma + blobs coloridos atrás. */
export function PhotoBlob({ src, alt, initials, className }: PhotoBlobProps) {
  const reduced = useReducedMotion();
  return (
    <div className={cn('relative mx-auto aspect-square w-full max-w-sm', className)}>
      <MorphBlob tones={['sun', 'coral']} className="absolute -top-4 -left-6 w-1/2 opacity-80" />
      <MorphBlob
        tones={['sky', 'mint']}
        className="absolute -right-4 -bottom-6 w-2/5 opacity-80"
        style={{ animationDelay: '-5s' }}
      />
      <m.div
        className="relative size-full"
        initial={{ scale: 0.85, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={cn(
            'bg-rose size-full overflow-hidden rounded-[60%_40%_30%_70%/60%_30%_70%_40%] shadow-2xl',
            !reduced && 'animate-blob-shape',
          )}
        >
          {src ? (
            <Image
              src={src}
              alt={alt}
              width={600}
              height={600}
              widths={[400, 600]}
              fullWidth={800}
              // Exibida com no máximo 24rem (max-w-sm); no celular ~80% da tela.
              sizes="min(24rem, 80vw)"
            />
          ) : (
            <div
              role="img"
              aria-label={alt}
              className="bg-brand-gradient font-display text-ink/80 grid size-full place-items-center text-8xl font-semibold"
            >
              {initials}
            </div>
          )}
        </div>
      </m.div>
    </div>
  );
}
