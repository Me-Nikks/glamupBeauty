import type { Metadata } from 'next';
import { ServicesMenu } from '@/components/sections/services-menu';
import { BookingCTA } from '@/components/booking/booking-widget';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description: `Explore our full menu of luxury beauty services at ${siteConfig.name}. Hair cuts, color, treatments, nails, makeup, and more.`,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-glamour">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
              Our Expertise
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-noir mt-4 mb-6">
              Services & Pricing
            </h1>
            <p className="text-lg text-charcoal/70">
              Discover our comprehensive menu of luxury beauty services. Each treatment
              is designed to enhance your natural beauty and leave you feeling refreshed
              and confident.
            </p>
          </div>
        </Container>
      </section>

      {/* Full Service Menu */}
      <ServicesMenu showAll />

      {/* Booking CTA */}
      <BookingCTA />
    </>
  );
}
