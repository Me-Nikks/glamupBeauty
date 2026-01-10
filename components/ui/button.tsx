'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'rose' | 'gold' | 'blush';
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
            'bg-blush-100 text-rose-800 hover:bg-blush-200 focus:ring-blush-300': variant === 'secondary',
            'border-2 border-noir text-noir hover:bg-noir hover:text-white focus:ring-noir': variant === 'outline',
            'text-noir hover:text-rose-700 hover:bg-blush-50 focus:ring-blush-500': variant === 'ghost',
            'bg-rose-800 text-white hover:bg-rose-900 focus:ring-rose-500 shadow-lg hover:shadow-xl': variant === 'rose',
            'bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400 text-noir font-semibold hover:shadow-glow-gold focus:ring-gold-500': variant === 'gold',
            'bg-blush-100 text-rose-700 hover:bg-blush-200 focus:ring-blush-300 border border-blush-200': variant === 'blush',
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
