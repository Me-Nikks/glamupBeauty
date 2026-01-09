'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Heart } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { siteConfig, navigation, serviceCategories } from '@/lib/config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-noir text-white">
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
                <span className="text-3xl font-serif font-bold">
                  {siteConfig.name.split(' ')[0]}
                </span>
                <span className="block text-sm tracking-[0.3em] uppercase text-rose-gold-400 -mt-1">
                  {siteConfig.name.split(' ').slice(1).join(' ')}
                </span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                {siteConfig.tagline}. Experience luxury beauty services in an elegant, relaxing atmosphere.
              </p>
              <div className="flex gap-4">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-primary-500 transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-primary-500 transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-full hover:bg-primary-500 transition-colors duration-300"
                  aria-label="TikTok"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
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
              <h4 className="text-lg font-serif font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-white/70 hover:text-rose-gold-400 transition-colors duration-300 text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/book"
                    className="text-rose-gold-400 hover:text-rose-gold-300 transition-colors duration-300 text-sm font-medium"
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
              <h4 className="text-lg font-serif font-semibold mb-6">Our Services</h4>
              <ul className="space-y-3">
                {serviceCategories.slice(0, 6).map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/services/${category.slug}`}
                      className="text-white/70 hover:text-rose-gold-400 transition-colors duration-300 text-sm"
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
              <h4 className="text-lg font-serif font-semibold mb-6">Visit Us</h4>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-rose-gold-400 flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.suite}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-rose-gold-400 flex-shrink-0" />
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-white/70 hover:text-rose-gold-400 transition-colors duration-300 text-sm"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-5 h-5 text-rose-gold-400 flex-shrink-0" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-white/70 hover:text-rose-gold-400 transition-colors duration-300 text-sm"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="w-5 h-5 text-rose-gold-400 flex-shrink-0 mt-0.5" />
                  <div className="text-white/70 text-sm">
                    <p>Mon - Tue: 10am - 7pm</p>
                    <p>Wed - Fri: 9am - 8pm</p>
                    <p>Sat: 9am - 6pm</p>
                    <p>Sun: Closed</p>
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
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <p>
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-primary-500 fill-primary-500" /> for beauty lovers
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
