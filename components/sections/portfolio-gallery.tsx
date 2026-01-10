'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, ArrowRight, Heart, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { galleryItems, GalleryItem } from '@/lib/config';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'hair', label: 'Hair' },
  { id: 'color', label: 'Color' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'nails', label: 'Nails' },
  { id: 'lashes', label: 'Lashes' },
];

interface PortfolioGalleryProps {
  showAll?: boolean;
  limit?: number;
}

export function PortfolioGallery({ showAll = false, limit = 8 }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const displayItems = showAll ? filteredItems : filteredItems.slice(0, limit);

  return (
    <section className="py-24 lg:py-32 bg-blush-50">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-rose-700 font-medium mb-4">
            Our Work
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-noir mb-6">
            The Portfolio
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Browse our Instagram-worthy transformations and get inspired for your next look.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-rose-700 text-white shadow-lg'
                  : 'bg-white text-charcoal hover:bg-blush-100 shadow-sm'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Masonry-style Gallery Grid */}
        <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {displayItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="break-inside-avoid"
              >
                <div
                  className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-500"
                  onClick={() => setSelectedImage(item)}
                >
                  <div className={`relative ${index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                    <Image
                      src={item.image}
                      alt={item.description}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

                  {/* Content on Hover */}
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {/* Stats */}
                    <div className="flex items-center gap-4 mb-2">
                      <div className="flex items-center gap-1 text-white">
                        <Heart className="w-4 h-4 fill-white" />
                        <span className="text-sm">{item.likes.toLocaleString()}</span>
                      </div>
                    </div>
                    <p className="text-white text-sm font-medium">{item.description}</p>
                    <p className="text-white/70 text-xs">by {item.stylist}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        {!showAll && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/gallery">
              <Button variant="outline" size="lg" className="group">
                View Full Gallery
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-noir/95 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-6 right-6 p-2 text-white hover:text-rose-400 transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-8 h-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-4xl w-full rounded-3xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-square md:aspect-[4/3]">
                  <Image
                    src={selectedImage.image}
                    alt={selectedImage.description}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Info Panel */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-noir via-noir/90 to-transparent p-8">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2 text-white">
                      <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                      <span>{selectedImage.likes.toLocaleString()}</span>
                    </div>
                  </div>
                  <p className="text-white text-lg font-medium mb-1">{selectedImage.description}</p>
                  <p className="text-white/60">by {selectedImage.stylist}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
