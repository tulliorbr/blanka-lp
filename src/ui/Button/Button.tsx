import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { m } from 'motion/react';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';
import { spring } from '@/motion/presets';
import { buttonVariants } from './variants';

type AnchorProps = Omit<
  ComponentPropsWithoutRef<'a'>,
  'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
>;

export interface ButtonProps extends AnchorProps, VariantProps<typeof buttonVariants> {
  href: string;
  /** Ícone ao final; desliza no hover. */
  trailing?: ReactNode;
}

/** Botão-link animado (todos os botões da LP navegam). */
export const Button = forwardRef<HTMLAnchorElement, ButtonProps>(function Button(
  { className, variant, size, trailing, children, ...props },
  ref,
) {
  return (
    <m.a
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={spring.bouncy}
      {...props}
    >
      <span>{children}</span>
      {trailing && (
        <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1">
          {trailing}
        </span>
      )}
    </m.a>
  );
});
