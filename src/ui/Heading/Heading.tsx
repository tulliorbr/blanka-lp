import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const sizes = {
  display: 'text-display font-semibold',
  h2: 'text-h2 font-semibold',
  h3: 'text-h3 font-semibold',
  h4: 'text-lg font-semibold leading-snug',
};

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level: 1 | 2 | 3 | 4;
  /** Tamanho visual independente do nível semântico. */
  size?: keyof typeof sizes;
}

const defaultSize = { 1: 'display', 2: 'h2', 3: 'h3', 4: 'h4' } as const;

export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag className={cn(sizes[size ?? defaultSize[level]], className)} {...props} />;
}
