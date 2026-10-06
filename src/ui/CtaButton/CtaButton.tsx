import type { CtaLocation } from '@/content/types';
import { site } from '@/content/site';
import { bookingHref } from '@/lib/booking';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/cn';
import { Magnetic } from '@/motion/Magnetic';
import { Button, type ButtonProps } from '@/ui/Button';
import { Icon } from '@/ui/Icon';

export interface CtaButtonProps extends Pick<ButtonProps, 'size' | 'variant' | 'className'> {
  location: CtaLocation;
  label?: string;
  /** Ocupa a largura toda no celular (mais fácil de tocar). */
  fullWidthOnMobile?: boolean;
}

/** "Agendar primeira consulta" — fonte única de link e rastreamento. */
export function CtaButton({
  location,
  label = site.ctaLabel,
  fullWidthOnMobile,
  size = 'lg',
  className,
  ...props
}: CtaButtonProps) {
  return (
    <Magnetic
      className={cn('inline-flex', fullWidthOnMobile && 'flex w-full sm:inline-flex sm:w-auto')}
    >
      <Button
        href={bookingHref(site.booking)}
        target="_blank"
        rel="noopener noreferrer"
        size={size}
        trailing={<Icon name="arrow-right" size={18} />}
        onClick={() => track('whatsapp_click', { cta_location: location })}
        data-cta={location}
        className={cn(fullWidthOnMobile && 'w-full sm:w-auto', className)}
        {...props}
      >
        {label}
      </Button>
    </Magnetic>
  );
}
