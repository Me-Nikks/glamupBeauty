'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { stylists, Stylist } from '@/lib/config';

interface StylistsGridProps {
  showAll?: boolean;
  limit?: number;
}

export function StylistsGrid({ showAll = false, limit = 4 }: StylistsGridProps) {
  const displayStylists = showAll ? stylists : stylists.slice(0, limit);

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
            Meet Our Artists
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-noir mt-4 mb-6">
            The Luxe Team
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Our talented team of beauty professionals brings years of experience,
            continuous education, and a passion for making every client feel beautiful.
          </p>
        </motion.div>

        {/* Stylists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayStylists.map((stylist, index) => (
            <StylistCard key={stylist.slug} stylist={stylist} index={index} />
          ))}
        </div>

        {/* View All Button */}
        {!showAll && stylists.length > limit && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/team">
              <Button variant="outline" size="lg" className="group">
                Meet the Full Team
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        )}
      </Container>
    </section>
  );
}

function StylistCard({ stylist, index }: { stylist: Stylist; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/team/${stylist.slug}`}>
        <div className="relative overflow-hidden rounded-2xl bg-blush-50 aspect-[3/4] mb-4">
          <Image
            src={stylist.image}
            alt={stylist.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Hover Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex flex-wrap gap-2 mb-3">
              {stylist.specialties.slice(0, 2).map((specialty) => (
                <span
                  key={specialty}
                  className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white"
                >
                  {specialty}
                </span>
              ))}
            </div>
            <span className="text-sm text-white/80">
              {stylist.yearsExperience}+ years experience
            </span>
          </div>

          {/* Instagram Badge */}
          {stylist.instagram && (
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                <Instagram className="w-5 h-5 text-white" />
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <h3 className="text-lg font-serif font-semibold text-noir group-hover:text-primary-600 transition-colors">
            {stylist.name}
          </h3>
          <p className="text-sm text-charcoal/60 mt-1">{stylist.title}</p>
        </div>
      </Link>
    </motion.div>
  );
}
