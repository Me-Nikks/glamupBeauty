'use client';

import { useEffect, useState } from 'react';

const FOLLOWER_COUNT = 3000;
const ANIMATION_DURATION = 1800;

export function FollowerCount({ className }: { className?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(FOLLOWER_COUNT);
      return;
    }

    let startTime: number | undefined;
    let animationFrame = 0;

    const updateCount = (timestamp: number) => {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / ANIMATION_DURATION, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(FOLLOWER_COUNT * easedProgress));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(updateCount);
      }
    };

    animationFrame = window.requestAnimationFrame(updateCount);

    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <>
      <span className={className} aria-hidden="true">
        {count >= FOLLOWER_COUNT ? '3K+' : count.toLocaleString('en-IN')}
      </span>
      <span className="sr-only">3,000+ followers</span>
    </>
  );
}
