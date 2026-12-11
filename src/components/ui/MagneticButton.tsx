import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary';

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const variantClasses: Record<Variant, string> = {
  primary:
    'border border-platinum bg-platinum text-obsidian hover:bg-silver hover:border-silver',
  secondary:
    'border border-silver/30 bg-transparent text-platinum hover:border-platinum hover:bg-platinum/5',
};

export function MagneticButton(props: ButtonProps | LinkProps) {
  const { children, variant = 'primary', className = '', ...rest } = props;
  const base =
    'inline-flex items-center justify-center gap-2.5 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] transition-all duration-300';
  const combined = `${base} ${variantClasses[variant]} ${className}`;

  if ('href' in props && props.href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={combined} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={combined} {...buttonProps}>
      {children}
    </button>
  );
}
