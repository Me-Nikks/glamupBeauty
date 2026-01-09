'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'bordered' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'md', hover = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'rounded-2xl transition-all duration-300',
          {
            // Variants
            'bg-white': variant === 'default',
            'bg-white shadow-lg': variant === 'elevated',
            'bg-white border border-blush-200': variant === 'bordered',
            'bg-white/80 backdrop-blur-sm border border-white/20': variant === 'glass',
            // Padding
            'p-0': padding === 'none',
            'p-4': padding === 'sm',
            'p-6': padding === 'md',
            'p-8': padding === 'lg',
            // Hover
            'hover:shadow-xl hover:-translate-y-1': hover,
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
  aspectRatio?: 'square' | 'video' | 'portrait' | 'auto';
}

const CardImage = forwardRef<HTMLDivElement, CardImageProps>(
  ({ className, aspectRatio = 'auto', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'overflow-hidden rounded-t-2xl',
          {
            'aspect-square': aspectRatio === 'square',
            'aspect-video': aspectRatio === 'video',
            'aspect-[3/4]': aspectRatio === 'portrait',
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardImage.displayName = 'CardImage';

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={clsx('p-6', className)} {...props}>
        {children}
      </div>
    );
  }
);

CardContent.displayName = 'CardContent';

const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <h3 ref={ref} className={clsx('text-xl font-serif font-semibold text-noir', className)} {...props}>
        {children}
      </h3>
    );
  }
);

CardTitle.displayName = 'CardTitle';

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <p ref={ref} className={clsx('text-charcoal/70 mt-2', className)} {...props}>
        {children}
      </p>
    );
  }
);

CardDescription.displayName = 'CardDescription';

export { Card, CardImage, CardContent, CardTitle, CardDescription };
export type { CardProps, CardImageProps };
