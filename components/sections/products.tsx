'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { products, Product } from '@/lib/config';

export function ProductsSection() {
  const featuredProducts = products.filter((p) => p.bestseller);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);

  return (
    <section className="py-24 lg:py-32 bg-white">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-primary font-medium mb-4">
            Shop The Look
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-foreground mb-6">
            Products We Love
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Maintain your salon-fresh look at home with our curated selection of
            professional-grade hair and beauty products.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Shop CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted mb-4">
            Shop in-store or ask your stylist for personalized recommendations
          </p>
          <Button variant="secondary" size="lg" className="group">
            <ShoppingBag className="w-5 h-5 mr-2" />
            Shop All Products
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2">
        {/* Image */}
        <div className="relative aspect-square bg-accent overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Bestseller Badge */}
          {product.bestseller && (
            <div className="absolute top-3 left-3">
              <div className="bg-accent px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3 text-foreground fill-primary" />
                <span className="text-xs font-semibold text-foreground">Bestseller</span>
              </div>
            </div>
          )}

          {/* Quick Add */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button variant="primary" fullWidth size="sm">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add to Bag
            </Button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-primary font-medium uppercase tracking-wide mb-1">
            {product.brand}
          </p>
          <h3 className="text-sm font-medium text-foreground mb-1 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-muted mb-2 line-clamp-1">
            {product.description}
          </p>
          <p className="text-lg font-display text-foreground">{product.price}</p>
        </div>
      </div>
    </motion.div>
  );
}
