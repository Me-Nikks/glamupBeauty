'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { Instagram, ArrowLeft, ArrowRight, Award, Clock, Star } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { stylists, siteConfig } from '@/lib/config';

interface StylistDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default function StylistDetailPage({ params }: StylistDetailPageProps) {
  const { slug } = use(params);
  const stylist = stylists.find((s) => s.slug === slug);

  if (!stylist) {
    notFound();
  }

  // Find other stylists for "Meet More" section
  const otherStylists = stylists.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-glamour">
        <Container>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Team
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={stylist.image}
                  alt={stylist.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-accent to-secondary rounded-2xl -z-10" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2">
                {stylist.name}
              </h1>
              <p className="text-xl text-primary font-medium mb-6">{stylist.title}</p>

              <p className="text-muted leading-relaxed mb-8">{stylist.bio}</p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-serif font-bold text-foreground">
                      {stylist.yearsExperience}+
                    </p>
                    <p className="text-xs text-muted">Years Experience</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-primary fill-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-serif font-bold text-foreground">5.0</p>
                    <p className="text-xs text-muted">Average Rating</p>
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-muted mb-3">Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {stylist.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="px-4 py-2 bg-white rounded-full text-sm font-medium text-foreground shadow-sm"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/book">
                  <Button variant="primary" size="lg" className="group">
                    Book with {stylist.name.split(' ')[0]}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                {stylist.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="lg">
                      <Instagram className="w-5 h-5 mr-2" />
                      {siteConfig.instagramHandle}
                    </Button>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Portfolio
            </h2>
            <p className="text-muted">A selection of {stylist.name}&apos;s recent work</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stylist.portfolio.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="aspect-square rounded-xl overflow-hidden group"
              >
                <Image
                  src={image}
                  alt={`${stylist.name} portfolio ${index + 1}`}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Meet More Stylists */}
      <section className="py-20 bg-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Meet More Artists
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {otherStylists.map((otherStylist, index) => (
              <motion.div
                key={otherStylist.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/team/${otherStylist.slug}`} className="group block">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4">
                    <Image
                      src={otherStylist.image}
                      alt={otherStylist.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
                    {otherStylist.name}
                  </h3>
                  <p className="text-sm text-muted">{otherStylist.title}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/team">
              <Button variant="outline" size="lg" className="group">
                View Full Team
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </Container>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-hover via-primary to-primary-hover text-background">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ready to Book?
            </h2>
            <p className="text-mist mb-8">
              Schedule your appointment with {stylist.name} and experience the Luxe difference.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/book">
                <Button
                  variant="primary"
                  size="lg"
                  className="!bg-background !text-primary hover:!bg-accent"
                >
                  Book Online
                </Button>
              </Link>
              <a href={`tel:${siteConfig.phone}`}>
                <Button
                  variant="outline"
                  size="lg"
                  className="!border-white/30 !text-white hover:!bg-white hover:!text-primary"
                >
                  Call {siteConfig.phone}
                </Button>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
