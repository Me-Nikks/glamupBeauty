import { Hero } from '@/components/sections/hero';
import { Proprietor } from '@/components/sections/proprietor';
import { FeaturedServices } from '@/components/sections/services-menu';
import { StylistsGrid } from '@/components/sections/stylists-grid';
import { PortfolioGallery } from '@/components/sections/portfolio-gallery';
import { BeforeAfter } from '@/components/sections/before-after';
import { BookingWidget } from '@/components/booking/booking-widget';
import { Testimonials } from '@/components/sections/testimonials';
import { SpecialsSection } from '@/components/sections/specials';
import { GiftCardsSection } from '@/components/sections/gift-cards';
import { BridalSection } from '@/components/sections/bridal';
import { ProductsSection } from '@/components/sections/products';
import { LoyaltySection } from '@/components/sections/loyalty';
import { InstagramFeed } from '@/components/sections/instagram-feed';

export default function HomePage() {
  return (
    <>
      {/* Hero Section - Split layout with stunning imagery and booking CTA */}
      <Hero />

      {/* Founder / Proprietor Section */}
      <Proprietor />

      {/* Featured Services - Service category cards with starting prices */}
      <FeaturedServices />

      {/* Portfolio Gallery - Instagram-style masonry grid */}
      <PortfolioGallery limit={8} />

      {/* Before & After Showcase - Transformation sliders */}
      <BeforeAfter />

      {/* Stylists Grid - Team showcase with Instagram handles */}
      <StylistsGrid limit={6} />

      {/* Specials & Promotions */}
      <SpecialsSection />

      {/* Bridal & Special Events Section */}
      <BridalSection />

      {/* Booking Widget - Service/stylist selection flow */}
      <BookingWidget />

      {/* Client Testimonials with photos */}
      <Testimonials />

      {/* Products We Love - Retail section */}
      <ProductsSection />

      {/* Loyalty Program */}
      <LoyaltySection />

      {/* Gift Cards Purchase Section */}
      <GiftCardsSection />

      {/* Instagram Feed */}
      <InstagramFeed />
    </>
  );
}
