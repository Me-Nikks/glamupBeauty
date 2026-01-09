import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, Award, Sparkles, Leaf } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StylistsGrid } from '@/components/sections/stylists-grid';
import { BookingCTA } from '@/components/booking/booking-widget';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${siteConfig.name}, our story, philosophy, and commitment to making every client feel beautiful.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&h=800&fit=crop"
            alt="Luxe Beauty Lounge interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-noir/80 via-noir/60 to-noir/40" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-2xl">
            <span className="text-sm tracking-[0.3em] uppercase text-rose-gold-400 font-medium">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 mb-6">
              Where Beauty Meets Artistry
            </h1>
            <p className="text-lg text-white/80">
              At {siteConfig.name}, we believe everyone deserves to feel beautiful.
              Our mission is to create a sanctuary where artistry meets relaxation,
              and every client leaves feeling their absolute best.
            </p>
          </div>
        </Container>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-cream">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
                Est. 2009
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-noir mt-4 mb-6">
                The Luxe Story
              </h2>
              <div className="space-y-4 text-charcoal/70">
                <p>
                  Luxe Beauty Lounge was born from a simple vision: to create a space where
                  clients could experience world-class beauty services in an environment that
                  feels like a retreat from everyday life.
                </p>
                <p>
                  Founded by master stylist Isabella Rose, our salon began as a small studio
                  with just two chairs. Today, we have grown into a full-service beauty
                  destination, but our commitment to personalized attention and exceptional
                  artistry remains unchanged.
                </p>
                <p>
                  Every member of our team is carefully selected not just for their technical
                  skills, but for their passion for making people feel beautiful. We invest
                  heavily in continuing education, ensuring our stylists stay at the forefront
                  of the latest techniques and trends.
                </p>
                <p>
                  Whether you are coming in for a quick trim or a complete transformation,
                  you can expect the same level of care, attention, and artistry that has
                  made us a trusted name in beauty for over a decade.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=1000&fit=crop"
                  alt="Luxe Beauty Lounge"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gradient-to-br from-rose-gold-300 to-primary-400 rounded-2xl -z-10" />
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-12">
            <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-noir mt-4 mb-6">
              Our Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card variant="bordered" padding="lg" className="text-center">
              <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-noir mb-2">
                Client First
              </h3>
              <p className="text-charcoal/60 text-sm">
                Every decision we make starts with one question: how does this serve our clients better?
              </p>
            </Card>

            <Card variant="bordered" padding="lg" className="text-center">
              <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-noir mb-2">
                Excellence
              </h3>
              <p className="text-charcoal/60 text-sm">
                We never stop learning, growing, and pushing ourselves to deliver exceptional results.
              </p>
            </Card>

            <Card variant="bordered" padding="lg" className="text-center">
              <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-noir mb-2">
                Artistry
              </h3>
              <p className="text-charcoal/60 text-sm">
                We see beauty as an art form, approaching each client as a unique canvas for creativity.
              </p>
            </Card>

            <Card variant="bordered" padding="lg" className="text-center">
              <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-noir mb-2">
                Sustainability
              </h3>
              <p className="text-charcoal/60 text-sm">
                We are committed to eco-friendly practices and products that are kind to you and the planet.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* The Experience */}
      <section className="py-20 bg-gradient-glamour">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] rounded-xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=600&fit=crop"
                    alt="Salon experience"
                    width={400}
                    height={600}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="aspect-[3/4] rounded-xl overflow-hidden mt-8">
                  <Image
                    src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=600&fit=crop"
                    alt="Nail services"
                    width={400}
                    height={600}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
                What to Expect
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-noir mt-4 mb-6">
                The Luxe Experience
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-noir mb-1">Warm Welcome</h3>
                    <p className="text-charcoal/60 text-sm">
                      From the moment you walk in, you will be greeted with a warm smile, offered a
                      beverage, and made to feel at home.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-noir mb-1">Personal Consultation</h3>
                    <p className="text-charcoal/60 text-sm">
                      Your stylist will take the time to understand your goals, lifestyle, and
                      preferences before recommending the perfect service.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-noir mb-1">Expert Service</h3>
                    <p className="text-charcoal/60 text-sm">
                      Using premium products and the latest techniques, your stylist will work
                      their magic while you relax and enjoy the experience.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-noir mb-1">Gorgeous Results</h3>
                    <p className="text-charcoal/60 text-sm">
                      Leave feeling confident, beautiful, and ready to take on the world with
                      tips for maintaining your new look at home.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/book">
                  <Button variant="rose" size="lg" className="group">
                    Experience Luxe
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Team Preview */}
      <StylistsGrid limit={4} />

      {/* Booking CTA */}
      <BookingCTA />
    </>
  );
}
