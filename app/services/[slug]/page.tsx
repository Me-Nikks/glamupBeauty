import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookingCTA } from '@/components/booking/booking-widget';
import { serviceCategories, stylists, siteConfig } from '@/lib/config';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return serviceCategories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = serviceCategories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: category.name,
    description: `${category.description} Book your ${category.name.toLowerCase()} appointment at ${siteConfig.name}.`,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const category = serviceCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  // Find related stylists (simplified - in production, you would filter by specialty)
  const relatedStylists = stylists.slice(0, 3);

  // Find other categories for navigation
  const otherCategories = serviceCategories.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="absolute inset-0">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/40" />
        </div>

        <Container className="relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-mist hover:text-background transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>

          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-background mb-6">
              {category.name}
            </h1>
            <p className="text-lg text-mist mb-8">{category.description}</p>
            <Link href="/book">
              <Button variant="primary" size="lg" className="group">
                Book {category.name}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Service List */}
      <section className="py-20 bg-background">
        <Container>
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-8">
                {category.name} Menu
              </h2>

              <div className="space-y-4">
                {category.services.map((service, index) => (
                  <Card
                    key={service.name}
                    variant="elevated"
                    padding="none"
                    className="overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex-grow">
                          <h3 className="text-lg font-serif font-semibold text-foreground">
                            {service.name}
                          </h3>
                          <p className="text-muted mt-1">{service.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-2xl font-serif font-bold text-primary">
                            {service.price}
                          </p>
                          <p className="flex items-center gap-1 text-sm text-muted mt-1">
                            <Clock className="w-4 h-4" />
                            {service.duration}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Pricing Note */}
              <div className="mt-8 p-6 bg-accent rounded-xl">
                <p className="text-sm text-muted">
                  <strong>Please note:</strong> Prices may vary based on hair length, density,
                  and desired result. A consultation is recommended for color corrections and
                  major transformations. Prices shown are starting prices.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              {/* Related Stylists */}
              <Card variant="bordered" padding="lg">
                <h3 className="text-lg font-serif font-semibold text-foreground mb-4">
                  Meet Our Specialists
                </h3>
                <div className="space-y-4">
                  {relatedStylists.map((stylist) => (
                    <Link
                      key={stylist.slug}
                      href={`/team/${stylist.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={stylist.image}
                          alt={stylist.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {stylist.name}
                        </p>
                        <p className="text-sm text-muted">{stylist.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link href="/team" className="block mt-4">
                  <Button variant="ghost" fullWidth className="text-primary">
                    View Full Team
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </Card>

              {/* Book Now Card */}
              <Card className="bg-gradient-to-br from-primary-hover to-primary text-background" padding="lg">
                <h3 className="text-lg font-serif font-semibold mb-2">
                  Ready to Book?
                </h3>
                <p className="text-mist text-sm mb-4">
                  Schedule your {category.name.toLowerCase()} appointment today.
                </p>
                <Link href="/book">
                  <Button
                    variant="secondary"
                    fullWidth
                    className="bg-white text-primary hover:bg-background"
                  >
                    Book Now
                  </Button>
                </Link>
                <p className="text-center text-mist text-sm mt-3">
                  or call {siteConfig.phone}
                </p>
              </Card>

              {/* Other Services */}
              <Card variant="bordered" padding="lg">
                <h3 className="text-lg font-serif font-semibold text-foreground mb-4">
                  Explore More Services
                </h3>
                <div className="space-y-3">
                  {otherCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/services/${cat.slug}`}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0 group"
                    >
                      <span className="text-muted group-hover:text-primary transition-colors">
                        {cat.name}
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                    </Link>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Booking CTA */}
      <BookingCTA />
    </>
  );
}
