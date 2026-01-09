'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { serviceCategories, ServiceCategory, ServiceItem } from '@/lib/config';

interface ServicesMenuProps {
  showAll?: boolean;
  limit?: number;
}

export function ServicesMenu({ showAll = false, limit = 4 }: ServicesMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    serviceCategories[0]?.slug || null
  );

  const displayCategories = showAll ? serviceCategories : serviceCategories.slice(0, limit);

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-noir mt-4 mb-6">
            Service Menu
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Discover our comprehensive range of luxury beauty services, each designed
            to enhance your natural beauty and leave you feeling refreshed.
          </p>
        </motion.div>

        {/* Service Categories */}
        <div className="space-y-4">
          {displayCategories.map((category, index) => (
            <ServiceCategoryCard
              key={category.slug}
              category={category}
              index={index}
              isExpanded={expandedCategory === category.slug}
              onToggle={() =>
                setExpandedCategory(
                  expandedCategory === category.slug ? null : category.slug
                )
              }
            />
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
                View Full Service Menu
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        )}
      </Container>
    </section>
  );
}

interface ServiceCategoryCardProps {
  category: ServiceCategory;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

function ServiceCategoryCard({
  category,
  index,
  isExpanded,
  onToggle,
}: ServiceCategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      {/* Category Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-6 p-6 text-left"
      >
        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-grow">
          <h3 className="text-xl font-serif font-semibold text-noir">
            {category.name}
          </h3>
          <p className="text-sm text-charcoal/60 mt-1 line-clamp-1">
            {category.description}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm text-primary-600 font-medium">
            {category.services.length} services
          </span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-5 h-5 text-charcoal/50" />
          </motion.div>
        </div>
      </button>

      {/* Expanded Services */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-blush-100">
              <div className="grid gap-4 mt-6">
                {category.services.map((service, serviceIndex) => (
                  <ServiceItemRow
                    key={service.name}
                    service={service}
                    index={serviceIndex}
                  />
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-blush-100">
                <Link href={`/services/${category.slug}`}>
                  <Button variant="ghost" className="group text-primary-600">
                    View {category.name} Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ServiceItemRow({ service, index }: { service: ServiceItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-blush-50 last:border-0"
    >
      <div className="flex-grow">
        <h4 className="font-medium text-noir">{service.name}</h4>
        <p className="text-sm text-charcoal/60 mt-0.5">{service.description}</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1 text-sm text-charcoal/60">
          <Clock className="w-4 h-4" />
          {service.duration}
        </div>
        <span className="text-lg font-serif font-semibold text-primary-600 min-w-[80px] text-right">
          {service.price}
        </span>
      </div>
    </motion.div>
  );
}
