'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Heart, ArrowRight, Calendar } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig, navigation, serviceCategories } from '@/lib/config';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const salonAddress = [
    siteConfig.address.street,
    siteConfig.address.suite,
    [siteConfig.address.city, siteConfig.address.state, siteConfig.address.country]
      .filter(Boolean)
      .join(', '),
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <footer className="bg-primary text-background">
      {/* CTA Section */}
      <div className="py-16 lg:py-20 bg-gradient-to-r from-primary-hover via-primary to-primary-hover relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        </div>
        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-background mb-6">
              Ready For Your Transformation?
            </h2>
            <p className="text-lg text-mist mb-8">
              Book your appointment today and let our talented team create a look you will love.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/book">
                <Button
                  variant="outline"
                  size="lg"
                  className="group !border-white !text-white hover:!bg-white hover:!text-primary"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Your Appointment
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href={`tel:${siteConfig.phone}`}>
                <Button
                  variant="outline"
                  size="lg"
                  className="!border-white/30 !text-white hover:!bg-white hover:!text-primary"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  {siteConfig.phone}
                </Button>
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Footer */}
      <div className="py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <span className="text-3xl font-display text-background">
                  Glamup
                </span>
                <span className="block text-sm tracking-[0.2em] uppercase text-mist -mt-1">
                  Beauty
                </span>
              </div>
              <p className="text-mist text-sm leading-relaxed">
                {siteConfig.tagline}. Experience premium beauty services in our Instagram-worthy studio.
              </p>
              <div className="flex gap-4">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-primary-hover transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-primary-hover transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-primary-hover transition-colors duration-300"
                  aria-label="TikTok"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
                <a
                  href={siteConfig.social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-primary-hover transition-colors duration-300"
                  aria-label="Pinterest"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                  </svg>
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-lg font-display mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-mist hover:text-background transition-colors duration-300 text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/book"
                    className="text-mist hover:text-background transition-colors duration-300 text-sm font-medium"
                  >
                    Book Appointment
                  </Link>
                </li>
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-lg font-display mb-6">Our Services</h4>
              <ul className="space-y-3">
                {serviceCategories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/services/${category.slug}`}
                      className="text-mist hover:text-background transition-colors duration-300 text-sm"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact & Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-lg font-display mb-6">Visit Us</h4>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-mist flex-shrink-0 mt-0.5" />
                  <span className="text-mist text-sm">{salonAddress}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-mist flex-shrink-0" />
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-mist hover:text-background transition-colors duration-300 text-sm"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-5 h-5 text-mist flex-shrink-0" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-mist hover:text-background transition-colors duration-300 text-sm"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="w-5 h-5 text-mist flex-shrink-0 mt-0.5" />
                  <div className="text-mist text-sm">
                    <p>Mon - Tue: 10am - 7pm</p>
                    <p>Wed - Thu: 10am - 8pm</p>
                    <p>Fri: 9am - 9pm</p>
                    <p>Sat: 9am - 7pm</p>
                    <p>Sun: 10am - 5pm</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-mist">
            <p>
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-mist fill-current" /> in Tumakuru
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
