import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const sizes = {
  lead: 'text-lead',
  body: 'text-base leading-relaxed',
  small: 'text-sm leading-relaxed',
};

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: keyof typeof sizes;
  muted?: boolean;
}

export function Text({ size = 'body', muted, className, ...props }: TextProps) {
  return (
    <p
      className={cn('max-w-[65ch]', sizes[size], muted && 'text-ink-soft', className)}
      {...props}
    />
  );
}
