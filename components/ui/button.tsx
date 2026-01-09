'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'rose';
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
            'bg-noir text-white hover:bg-charcoal focus:ring-noir': variant === 'primary',
            'bg-cream text-noir hover:bg-champagne focus:ring-blush-300': variant === 'secondary',
            'border-2 border-noir text-noir hover:bg-noir hover:text-white focus:ring-noir': variant === 'outline',
            'text-noir hover:text-primary-600 hover:bg-blush-50 focus:ring-primary-500': variant === 'ghost',
            'bg-gradient-to-r from-rose-gold-400 to-primary-500 text-white hover:from-rose-gold-500 hover:to-primary-600 focus:ring-primary-500 shadow-lg hover:shadow-xl': variant === 'rose',
            // Sizes
            'px-4 py-2 text-sm rounded-md': size === 'sm',
            'px-6 py-3 text-base rounded-lg': size === 'md',
            'px-8 py-4 text-lg rounded-xl': size === 'lg',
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
