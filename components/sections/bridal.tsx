'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Check, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { bridalPackages, BridalPackage } from '@/lib/config';

export function BridalSection() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative z-10">
              <div className="absolute -inset-4 bg-gradient-to-br from-blush-200 via-rose-100 to-gold-100 rounded-3xl -rotate-2" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=1000&fit=crop"
                  alt="Bridal Beauty"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-card p-6 max-w-xs z-20"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
                </div>
                <div>
                  <p className="font-display text-noir">500+</p>
                  <p className="text-xs text-charcoal/60">Happy Brides</p>
                </div>
              </div>
              <p className="text-sm text-charcoal/70 italic">
                &ldquo;My wedding day beauty was absolutely perfect!&rdquo;
              </p>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-sm tracking-[0.3em] uppercase text-rose-700 font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Bridal Services
            </span>
            <h2 className="text-4xl md:text-5xl font-display text-noir mb-6">
              Your Perfect Day Deserves Perfect Beauty
            </h2>
            <p className="text-lg text-charcoal/70 mb-8">
              From engagement to &ldquo;I do,&rdquo; our bridal team is dedicated to making you
              look and feel absolutely stunning on your most special day.
            </p>

            {/* What We Offer */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blush-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-rose-600" />
                </div>
                <div>
                  <p className="font-medium text-noir">Trial Sessions</p>
                  <p className="text-sm text-charcoal/60">Perfect your look before the big day</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blush-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-rose-600" />
                </div>
                <div>
                  <p className="font-medium text-noir">On-Location Service</p>
                  <p className="text-sm text-charcoal/60">We come to you on your wedding day</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blush-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-rose-600" />
                </div>
                <div>
                  <p className="font-medium text-noir">Bridal Party Packages</p>
                  <p className="text-sm text-charcoal/60">Special rates for your whole party</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <Link href="/book?service=bridal">
                <Button variant="rose" size="lg" className="group">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Bridal Consultation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bridal Packages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-display text-noir mb-4">Bridal Packages</h3>
            <p className="text-charcoal/70">Choose the perfect package for your wedding beauty needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {bridalPackages.map((pkg, index) => (
              <BridalPackageCard key={pkg.id} package={pkg} index={index} />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function BridalPackageCard({ package: pkg, index }: { package: BridalPackage; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div
        className={`relative bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 h-full flex flex-col ${
          pkg.popular ? 'ring-2 ring-rose-500' : ''
        }`}
      >
        {/* Popular Badge */}
        {pkg.popular && (
          <div className="absolute top-0 left-0 right-0 bg-rose-500 text-white text-center py-2 text-sm font-medium">
            Most Popular
          </div>
        )}

        {/* Image */}
        <div className={`relative h-48 overflow-hidden ${pkg.popular ? 'mt-8' : ''}`}>
          <Image
            src={pkg.image}
            alt={pkg.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/60 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <p className="text-2xl font-display text-white">{pkg.price}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <h4 className="text-xl font-display text-noir mb-2">{pkg.name}</h4>
          <p className="text-sm text-charcoal/70 mb-4">{pkg.description}</p>

          {/* Includes */}
          <ul className="space-y-2 mb-6 flex-grow">
            {pkg.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <Check className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="text-charcoal/70">{item}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Link href="/book?service=bridal">
            <Button
              variant={pkg.popular ? 'rose' : 'blush'}
              fullWidth
              className="group"
            >
              Book This Package
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
