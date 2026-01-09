import type { Metadata } from 'next';
import { PortfolioGallery } from '@/components/sections/portfolio-gallery';
import { BeforeAfterSection } from '@/components/sections/before-after';
import { BookingCTA } from '@/components/booking/booking-widget';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Gallery',
  description: `Browse our portfolio of stunning hair, makeup, and nail transformations at ${siteConfig.name}. See before and after results.`,
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-glamour">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
              Our Work
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-noir mt-4 mb-6">
              Gallery
            </h1>
            <p className="text-lg text-charcoal/70">
              Browse through our collection of stunning transformations. Each image represents
              our commitment to artistry and our clients&apos; satisfaction.
            </p>
          </div>
        </Container>
      </section>

      {/* Full Gallery */}
      <PortfolioGallery showAll />

      {/* Before & After */}
      <BeforeAfterSection showAll />

      {/* Booking CTA */}
      <BookingCTA />
    </>
  );
}
