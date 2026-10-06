import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'group relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,color] duration-300 select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-coral text-ink shadow-[0_14px_30px_-12px_var(--color-coral-deep)] hover:bg-coral-deep hover:shadow-[0_18px_36px_-12px_var(--color-coral-deep)]',
        dark: 'bg-ink text-cream shadow-[0_14px_30px_-14px_var(--color-ink)] hover:bg-[#3b2c56]',
        secondary: 'bg-paper/80 text-ink ring-2 ring-ink/10 backdrop-blur hover:ring-ink/30',
        ghost: 'text-ink hover:bg-ink/5',
      },
      size: {
        sm: 'px-4 text-sm',
        md: 'px-6 text-base',
        lg: 'min-h-14 px-7 text-base sm:px-8 sm:text-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);
