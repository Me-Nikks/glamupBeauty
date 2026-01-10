'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Gift, Calendar } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { specials, Special } from '@/lib/config';

export function SpecialsSection() {
  const featuredSpecials = specials.filter((s) => s.featured);
  const otherSpecials = specials.filter((s) => !s.featured);

  return (
    <section id="specials" className="py-24 lg:py-32 bg-gradient-glamour">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-rose-700 font-medium mb-4">
            Special Offers
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-noir mb-6">
            Current Promotions
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Take advantage of our exclusive offers and treat yourself to the
            luxury beauty experience you deserve.
          </p>
        </motion.div>

        {/* Featured Specials - Large Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {featuredSpecials.map((special, index) => (
            <FeaturedSpecialCard key={special.id} special={special} index={index} />
          ))}
        </div>

        {/* Other Specials - Smaller Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherSpecials.map((special, index) => (
            <SpecialCard key={special.id} special={special} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/book">
            <Button variant="rose" size="lg" className="group">
              Book & Save
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

function FeaturedSpecialCard({ special, index }: { special: Special; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="group relative bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500">
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative h-64 md:h-auto overflow-hidden">
            <Image
              src={special.image}
              alt={special.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-noir/40 to-transparent md:bg-none" />

            {/* Discount Badge */}
            <div className="absolute top-4 left-4 md:hidden">
              <div className="bg-rose-700 text-white px-4 py-2 rounded-full font-semibold">
                {special.discount}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 flex flex-col justify-center">
            {/* Discount Badge - Desktop */}
            <div className="hidden md:inline-flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-2 rounded-full self-start mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold">{special.discount}</span>
            </div>

            <h3 className="text-2xl font-display text-noir mb-3">{special.title}</h3>
            <p className="text-charcoal/70 mb-4">{special.description}</p>

            {special.terms && (
              <p className="text-xs text-charcoal/50 mb-4">*{special.terms}</p>
            )}

            <div className="flex items-center gap-4">
              <Link href="/book">
                <Button variant="rose" className="group/btn">
                  Claim Offer
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <span className="text-sm text-charcoal/50">
                Valid: {special.validUntil}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SpecialCard({ special, index }: { special: Special; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-40 overflow-hidden">
          <Image
            src={special.image}
            alt={special.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/60 to-transparent" />

          {/* Discount */}
          <div className="absolute bottom-4 left-4">
            <span className="bg-white px-3 py-1 rounded-full text-sm font-semibold text-rose-700">
              {special.discount}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-lg font-display text-noir mb-2">{special.title}</h3>
          <p className="text-sm text-charcoal/70 mb-3 flex-grow line-clamp-2">
            {special.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-charcoal/50">{special.validUntil}</span>
            <Link href="/book" className="text-rose-700 hover:text-rose-800 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
