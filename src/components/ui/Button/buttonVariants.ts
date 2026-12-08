import { cn } from '~/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'lg';

const BASE =
  'group/button relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-display font-semibold tracking-wide uppercase [font-stretch:112%] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-snap focus-ring active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_10px_40px_-10px_var(--color-brand-glow)] hover:bg-[#b01cff] hover:shadow-[0_0_0_1px_rgb(255_255_255/0.2)_inset,0_14px_50px_-8px_var(--color-brand-glow)]',
  secondary:
    'border border-line-strong bg-white/[0.03] text-text hover:border-white/30 hover:bg-white/[0.07]',
  ghost: 'text-text hover:text-brand-soft'
};

const SIZES: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-xs',
  lg: 'h-13 px-7 text-sm'
};

/* Class names for a button or a link styled as one */
export const buttonVariants = ({
  variant = 'primary',
  size = 'md',
  className
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) => cn(BASE, VARIANTS[variant], SIZES[size], className);
