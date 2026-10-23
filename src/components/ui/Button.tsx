import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const variants = {
  primary:
    'bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm active:scale-[0.98]',
  secondary:
    'bg-surface border border-border text-foreground hover:bg-surface-muted shadow-sm active:scale-[0.98]',
  ghost: 'text-foreground hover:bg-surface-muted active:scale-[0.98]',
  outline:
    'border border-primary/30 text-primary hover:bg-primary-muted dark:border-primary/40',
  danger: 'bg-destructive text-white hover:opacity-90 active:scale-[0.98]',
} as const;

const sizes = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-sm gap-2',
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

const baseClass =
  'inline-flex items-center justify-center rounded-[var(--radius-md)] font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-50';

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const classes = cn(baseClass, variants[variant], sizes[size], className);

  if ('href' in props && props.href) {
    const { href, target, rel } = props;
    return (
      <Link href={href} target={target} rel={rel} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = props as ButtonAsButton;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
