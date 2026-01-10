'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Scissors, Sparkles, Eye, Heart, Star } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { serviceCategories, ServiceCategory } from '@/lib/config';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  scissors: Scissors,
  sparkles: Sparkles,
  eye: Eye,
  heart: Heart,
  star: Star,
};

interface ServicesMenuProps {
  showAll?: boolean;
  limit?: number;
}

export function ServicesMenu({ showAll = false, limit = 5 }: ServicesMenuProps) {
  const displayCategories = showAll ? serviceCategories : serviceCategories.slice(0, limit);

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
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-rose-700 font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-noir mb-6">
            What We Offer
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            From hair transformations to lash perfection, discover our curated menu
            of premium beauty services designed to make you feel your absolute best.
          </p>
        </motion.div>

        {/* Service Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayCategories.map((category, index) => (
            <ServiceCategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>

        {/* View All Button */}
        {!showAll && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button variant="outline" size="lg" className="group">
                View Full Menu
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        )}
      </Container>
    </section>
  );
}

function ServiceCategoryCard({ category, index }: { category: ServiceCategory; index: number }) {
  const Icon = iconMap[category.icon] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/services/${category.slug}`}>
        <div className="group relative bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2">
          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/30 to-transparent" />

            {/* Starting Price Badge */}
            <div className="absolute top-4 right-4">
              <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="text-sm font-semibold text-rose-800">From {category.startingPrice}</span>
              </div>
            </div>

            {/* Category Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-2xl font-display text-white">{category.name}</h3>
              </div>
              <p className="text-white/80 text-sm line-clamp-2">{category.description}</p>
            </div>
          </div>

          {/* Services Preview */}
          <div className="p-6 bg-gradient-to-b from-white to-blush-50/50">
            <div className="space-y-3 mb-4">
              {category.services.slice(0, 3).map((service) => (
                <div key={service.name} className="flex justify-between items-center text-sm">
                  <span className="text-charcoal">{service.name}</span>
                  <span className="text-rose-700 font-medium">{service.price}</span>
                </div>
              ))}
            </div>

            {category.services.length > 3 && (
              <p className="text-xs text-charcoal/50 mb-4">
                +{category.services.length - 3} more services
              </p>
            )}

            <div className="flex items-center text-rose-700 font-medium text-sm group-hover:text-rose-800 transition-colors">
              View All {category.name} Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Featured Services Section for Homepage
export function FeaturedServices() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-glamour">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-rose-700 font-medium mb-4">
            Signature Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-noir mb-6">
            Most Loved
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Featured Service Cards - Horizontal Scroll on Mobile */}
        <div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar lg:grid lg:grid-cols-5 lg:overflow-visible">
          {serviceCategories.map((category, index) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-64 lg:w-auto"
            >
              <Link href={`/services/${category.slug}`}>
                <div className="group relative bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 text-center p-6">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-rose-100 transition-colors">
                    {(() => {
                      const Icon = iconMap[category.icon] || Sparkles;
                      return <Icon className="w-8 h-8 text-rose-600" />;
                    })()}
                  </div>

                  {/* Name */}
                  <h3 className="text-xl font-display text-noir mb-2">{category.name}</h3>

                  {/* Starting Price */}
                  <p className="text-sm text-rose-700 font-medium mb-3">From {category.startingPrice}</p>

                  {/* Arrow */}
                  <ArrowRight className="w-5 h-5 text-rose-400 mx-auto group-hover:text-rose-600 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <Button variant="rose" size="lg" className="group">
              View Full Service Menu
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
