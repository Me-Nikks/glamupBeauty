'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { beforeAfterItems, BeforeAfter } from '@/lib/config';

interface BeforeAfterSectionProps {
  showAll?: boolean;
  limit?: number;
}

export function BeforeAfterSection({ showAll = false, limit = 3 }: BeforeAfterSectionProps) {
  const displayItems = showAll ? beforeAfterItems : beforeAfterItems.slice(0, limit);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
            Transformations
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-noir mt-4 mb-6">
            Before & After
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Witness the magic of our transformations. Drag the slider to see
            the incredible before and after results.
          </p>
        </motion.div>

        {/* Before/After Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayItems.map((item, index) => (
            <BeforeAfterCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function BeforeAfterCard({ item, index }: { item: BeforeAfter; index: number }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.min(Math.max(percentage, 0), 100));
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div
        ref={containerRef}
        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Full) */}
        <Image
          src={item.after}
          alt="After"
          fill
          className="object-cover"
          draggable={false}
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <Image
            src={item.before}
            alt="Before"
            fill
            className="object-cover"
            style={{ minWidth: containerRef.current?.offsetWidth }}
            draggable={false}
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
            <div className="flex gap-0.5">
              <svg className="w-3 h-3 text-noir" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
              <svg className="w-3 h-3 text-noir" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-noir/70 backdrop-blur-sm rounded-full">
          <span className="text-xs font-medium text-white uppercase tracking-wide">Before</span>
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 bg-white/70 backdrop-blur-sm rounded-full">
          <span className="text-xs font-medium text-noir uppercase tracking-wide">After</span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-2">
        <p className="text-charcoal/80 text-sm">{item.description}</p>
        <div className="flex justify-between text-sm">
          <span className="text-primary-600 font-medium">{item.service}</span>
          <span className="text-charcoal/60">by {item.stylist}</span>
        </div>
      </div>
    </motion.div>
  );
}
