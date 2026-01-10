'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Instagram, MapPin, Sparkles, Heart } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig, navigation } from '@/lib/config';
import { clsx } from 'clsx';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Glamour Top Bar - Social & Contact */}
      <div
        className={clsx(
          'hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
        )}
      >
        <div className="bg-gradient-to-r from-blush-50 via-white to-blush-50 border-b border-blush-100">
          <Container>
            <div className="flex items-center justify-between py-2 text-xs">
              <div className="flex items-center gap-4">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-rose-600 hover:text-rose-700 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span className="font-medium">{siteConfig.instagramHandle}</span>
                </a>
                <span className="text-blush-300">|</span>
                <div className="flex items-center gap-1.5 text-charcoal/60">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Downtown LA</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-1.5 text-charcoal/70 hover:text-rose-600 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{siteConfig.phone}</span>
                </a>
                <Link
                  href="/book"
                  className="flex items-center gap-1.5 px-3 py-1 bg-rose-600 text-white rounded-full hover:bg-rose-700 transition-colors"
                >
                  <Sparkles className="w-3 h-3" />
                  <span className="font-medium">Book Now</span>
                </Link>
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Main Navbar - Centered Logo Design */}
      <header
        className={clsx(
          'fixed left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'top-0 bg-white/98 backdrop-blur-md shadow-sm'
            : 'lg:top-[41px] top-0 bg-white/80 backdrop-blur-sm'
        )}
      >
        <Container>
          <nav className={clsx(
            'relative flex items-center justify-between transition-all duration-300',
            isScrolled ? 'py-3' : 'py-4'
          )}>
            {/* Left Navigation */}
            <div className="hidden lg:flex items-center gap-6 flex-1">
              {navigation.slice(0, 3).map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'text-sm font-medium tracking-wide transition-all duration-300 relative group',
                    pathname === item.href
                      ? 'text-rose-700'
                      : 'text-charcoal/70 hover:text-rose-600'
                  )}
                >
                  {item.name}
                  <span className={clsx(
                    'absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-rose-400 transition-all duration-300',
                    pathname === item.href ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  )} />
                </Link>
              ))}
            </div>

            {/* Centered Logo */}
            <Link href="/" className="relative z-10 flex-shrink-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="text-center"
              >
                {/* Decorative flourish */}
                <div className="hidden lg:flex items-center justify-center gap-3 mb-1">
                  <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-rose-300" />
                  <Heart className="w-3 h-3 text-rose-400" fill="currentColor" />
                  <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-rose-300" />
                </div>
                <span className={clsx(
                  'font-display tracking-wide block transition-all duration-300',
                  isScrolled ? 'text-2xl' : 'text-2xl lg:text-3xl'
                )}>
                  <span className="text-noir">Blush</span>
                </span>
                <span className="text-[10px] lg:text-xs tracking-[0.3em] uppercase text-rose-600 font-medium">
                  Beauty Bar
                </span>
              </motion.div>
            </Link>

            {/* Right Navigation */}
            <div className="hidden lg:flex items-center gap-6 flex-1 justify-end">
              {navigation.slice(3).map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'text-sm font-medium tracking-wide transition-all duration-300 relative group',
                    pathname === item.href
                      ? 'text-rose-700'
                      : 'text-charcoal/70 hover:text-rose-600'
                  )}
                >
                  {item.name}
                  <span className={clsx(
                    'absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-rose-400 transition-all duration-300',
                    pathname === item.href ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  )} />
                </Link>
              ))}
            </div>

            {/* Mobile: Phone + Menu */}
            <div className="lg:hidden flex items-center gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="p-2 text-rose-600"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                  'p-2 rounded-full transition-all duration-300',
                  isOpen ? 'bg-rose-100 text-rose-700' : 'text-noir hover:bg-blush-50'
                )}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </nav>
        </Container>

        {/* Decorative bottom border */}
        <div className={clsx(
          'absolute bottom-0 left-0 right-0 h-[1px] transition-opacity duration-300',
          isScrolled ? 'bg-blush-100 opacity-100' : 'opacity-0'
        )} />
      </header>

      {/* Mobile Menu - Elegant Slide */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-noir/20 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-xs bg-white shadow-2xl"
            >
              {/* Decorative header */}
              <div className="bg-gradient-to-r from-blush-50 to-rose-50 px-6 pt-20 pb-6 border-b border-blush-100">
                <div className="text-center">
                  <span className="font-display text-2xl text-noir">Blush</span>
                  <span className="block text-xs tracking-[0.3em] uppercase text-rose-600 mt-1">
                    Beauty Bar
                  </span>
                </div>
              </div>

              {/* Navigation */}
              <div className="px-6 py-6">
                <nav className="space-y-1">
                  {navigation.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={clsx(
                          'flex items-center justify-between py-3 px-4 rounded-xl transition-all duration-300',
                          pathname === item.href
                            ? 'bg-rose-50 text-rose-700'
                            : 'text-charcoal hover:bg-blush-50 hover:text-rose-600'
                        )}
                      >
                        <span className="font-medium">{item.name}</span>
                        {pathname === item.href && (
                          <Sparkles className="w-4 h-4 text-rose-400" />
                        )}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* CTA */}
                <div className="mt-6 pt-6 border-t border-blush-100">
                  <Link href="/book" onClick={() => setIsOpen(false)}>
                    <Button variant="rose" fullWidth className="rounded-full">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Book Appointment
                    </Button>
                  </Link>
                </div>

                {/* Social & Contact */}
                <div className="mt-6 space-y-4">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center gap-3 text-charcoal/70 hover:text-rose-600 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-blush-50 flex items-center justify-center">
                      <Phone className="w-4 h-4 text-rose-500" />
                    </div>
                    <span className="text-sm">{siteConfig.phone}</span>
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-charcoal/70 hover:text-rose-600 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-blush-50 flex items-center justify-center">
                      <Instagram className="w-4 h-4 text-rose-500" />
                    </div>
                    <span className="text-sm">{siteConfig.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
