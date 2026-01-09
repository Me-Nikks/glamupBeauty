import type { Metadata } from 'next';
import { StylistsGrid } from '@/components/sections/stylists-grid';
import { BookingCTA } from '@/components/booking/booking-widget';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Our Team',
  description: `Meet the talented beauty professionals at ${siteConfig.name}. Expert stylists, colorists, makeup artists, and nail technicians.`,
};

export default function TeamPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-glamour">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
              Our Artists
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-noir mt-4 mb-6">
              Meet the Team
            </h1>
            <p className="text-lg text-charcoal/70">
              Our talented team of beauty professionals brings years of experience,
              continuous education, and a genuine passion for making every client
              feel beautiful.
            </p>
          </div>
        </Container>
      </section>

      {/* Full Team Grid */}
      <StylistsGrid showAll />

      {/* Why Our Team */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-noir mb-4">
              Why Choose Our Team?
            </h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              What sets our stylists apart is their commitment to excellence and ongoing education.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-primary-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-noir mb-2">
                Continuous Education
              </h3>
              <p className="text-charcoal/60">
                Our team regularly attends workshops, seminars, and training sessions
                with industry leaders to stay current with the latest techniques.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-primary-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-noir mb-2">
                Personalized Approach
              </h3>
              <p className="text-charcoal/60">
                Every client receives a thorough consultation to understand their
                lifestyle, preferences, and goals before any service begins.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-primary-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-noir mb-2">
                Premium Products
              </h3>
              <p className="text-charcoal/60">
                We use only the highest quality, professional-grade products that
                deliver exceptional results while maintaining hair health.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Booking CTA */}
      <BookingCTA />
    </>
  );
}
