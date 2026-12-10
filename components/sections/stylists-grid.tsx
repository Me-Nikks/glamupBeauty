'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig, stylists, Stylist } from '@/lib/config';

interface StylistsGridProps {
  showAll?: boolean;
  limit?: number;
}

export function StylistsGrid({ showAll = false, limit = 4 }: StylistsGridProps) {
  const displayStylists = showAll ? stylists : stylists.slice(0, limit);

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
            Meet The Artists
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-foreground mb-6">
            Our Talented Team
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Each member of our team brings unique expertise and a shared passion for
            creating beautiful, confidence-boosting transformations.
          </p>
        </motion.div>

        {/* Stylists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
      <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={stylist.image}
            alt={stylist.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Featured Badge */}
          {stylist.featured && (
            <div className="absolute top-4 left-4">
              <div className="bg-gradient-to-r from-accent to-accent px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-foreground" />
                <span className="text-xs font-semibold text-foreground">Featured Artist</span>
              </div>
            </div>
          )}

          {/* Instagram Link */}
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-accent"
            onClick={(e) => e.stopPropagation()}
          >
            <Instagram className="w-5 h-5 text-primary" />
          </a>

          {/* Hover Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            {/* Specialties */}
            <div className="flex flex-wrap gap-2 mb-4">
              {stylist.specialties.slice(0, 3).map((specialty) => (
                <span
                  key={specialty}
                  className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white"
                >
                  {specialty}
                </span>
              ))}
            </div>

            {/* Experience */}
            <p className="text-mist text-sm">
              {stylist.yearsExperience}+ years experience
            </p>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-6">
          <div className="mb-4">
            <h3 className="text-xl font-display text-foreground group-hover:text-primary transition-colors">
              {stylist.name}
            </h3>
            <p className="text-sm text-muted">{stylist.title}</p>
          </div>

          {/* Instagram Handle */}
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-4"
          >
            <Instagram className="w-4 h-4" />
            <span>{siteConfig.instagramHandle}</span>
          </a>

          {/* Book Button */}
          <Link href={`/book?stylist=${stylist.slug}`}>
            <Button variant="secondary" fullWidth className="group/btn">
              <Calendar className="w-4 h-4 mr-2" />
              Book with {stylist.name.split(' ')[0]}
              <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

// Featured Stylists Component for Homepage
export function FeaturedStylists() {
  const featuredStylists = stylists.filter((s) => s.featured).slice(0, 2);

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
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-primary font-medium mb-4">
            Featured Artists
          </span>
          <h2 className="text-4xl md:text-5xl font-display text-foreground mb-6">
            Meet Our Founders
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Featured Stylists */}
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {featuredStylists.map((stylist, index) => (
            <motion.div
              key={stylist.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Image */}
              <div className="relative w-full md:w-48 aspect-square md:aspect-[3/4] rounded-2xl overflow-hidden flex-shrink-0">
                <Image
                  src={stylist.image}
                  alt={stylist.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-grow">
                <h3 className="text-2xl font-display text-foreground mb-1">{stylist.name}</h3>
                <p className="text-primary font-medium mb-3">{stylist.title}</p>
                <p className="text-muted text-sm mb-4 line-clamp-3">{stylist.bio}</p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {stylist.specialties.slice(0, 3).map((specialty) => (
                    <span
                      key={specialty}
                      className="px-3 py-1 bg-accent text-primary rounded-full text-xs font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-muted hover:text-primary transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    {stylist.instagram}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Team */}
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
      </Container>
    </section>
  );
}
