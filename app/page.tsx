import { Hero } from '@/components/sections/hero';
import { ServicesMenu } from '@/components/sections/services-menu';
import { StylistsGrid } from '@/components/sections/stylists-grid';
import { PortfolioGallery } from '@/components/sections/portfolio-gallery';
import { BeforeAfterSection } from '@/components/sections/before-after';
import { Testimonials } from '@/components/sections/testimonials';
import { InstagramFeed } from '@/components/sections/instagram-feed';
import { BookingCTA } from '@/components/booking/booking-widget';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesMenu limit={4} />
      <StylistsGrid limit={4} />
      <PortfolioGallery limit={8} />
      <BeforeAfterSection limit={3} />
      <Testimonials />
      <BookingCTA />
      <InstagramFeed />
    </>
  );
}
