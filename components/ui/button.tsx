'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          {
            // Variants
            'bg-primary text-white hover:bg-primary-hover focus:ring-primary': variant === 'primary',
            'border border-primary bg-transparent text-primary hover:bg-primary hover:text-white focus:ring-primary':
              variant === 'secondary' || variant === 'outline',
            'text-foreground hover:text-primary hover:bg-accent focus:ring-primary': variant === 'ghost',
            // Sizes
            'px-4 py-2 text-sm rounded-full': size === 'sm',
            'px-6 py-3 text-base rounded-full': size === 'md',
            'px-8 py-4 text-lg rounded-full': size === 'lg',
            // Full width
            'w-full': fullWidth,
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };
