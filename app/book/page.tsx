import type { Metadata } from 'next';
import { BookingWidget } from '@/components/booking/booking-widget';
import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description: `Schedule your appointment at ${siteConfig.name}. Book online or call us today for hair, makeup, nails, and more.`,
};

export default function BookPage() {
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
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-8 bg-gradient-glamour">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm tracking-[0.3em] uppercase text-primary font-medium">
              Schedule Your Visit
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mt-4 mb-6">
              Book an Appointment
            </h1>
            <p className="text-lg text-muted">
              Ready for your beauty transformation? Select your service, choose your stylist,
              and pick a time that works for you.
            </p>
          </div>
        </Container>
      </section>

      {/* Booking Widget */}
      <BookingWidget />

      {/* Contact Info */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Other Ways to Book
            </h2>
            <p className="text-muted">
              Prefer to speak with us directly? We&apos;re here to help.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card variant="bordered" padding="lg" className="text-center">
              <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">Call Us</h3>
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-primary hover:text-primary-hover font-medium"
              >
                {siteConfig.phone}
              </a>
              <p className="text-sm text-muted mt-2">
                We answer during business hours
              </p>
            </Card>

            <Card variant="bordered" padding="lg" className="text-center">
              <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">Email Us</h3>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-primary hover:text-primary-hover font-medium break-all"
              >
                {siteConfig.email}
              </a>
              <p className="text-sm text-muted mt-2">
                We respond within 24 hours
              </p>
            </Card>

            <Card variant="bordered" padding="lg" className="text-center">
              <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-2">Visit Us</h3>
              <p className="text-muted">{salonAddress}</p>
              <p className="text-sm text-muted mt-2">Walk-ins welcome!</p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Policies */}
      <section className="py-20 bg-background">
        <Container size="md">
          <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-12">
            Booking Policies
          </h2>

          <div className="space-y-6">
            <Card variant="elevated" padding="lg">
              <h3 className="font-serif font-semibold text-foreground mb-2 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Cancellation Policy
              </h3>
              <p className="text-muted">
                We understand that plans change. We kindly ask for at least 24 hours notice
                if you need to cancel or reschedule your appointment. Cancellations made
                within 24 hours may be subject to a cancellation fee of 50% of the service price.
              </p>
            </Card>

            <Card variant="elevated" padding="lg">
              <h3 className="font-serif font-semibold text-foreground mb-2">Late Arrivals</h3>
              <p className="text-muted">
                Please arrive 5-10 minutes before your scheduled appointment time. If you
                arrive more than 15 minutes late, we may need to reschedule your appointment
                or modify your services to fit within the remaining time.
              </p>
            </Card>

            <Card variant="elevated" padding="lg">
              <h3 className="font-serif font-semibold text-foreground mb-2">Deposits</h3>
              <p className="text-muted">
                For certain services (color corrections, bridal appointments, and services
                over ₹200), a deposit may be required to secure your booking. This deposit
                will be applied to your final service total.
              </p>
            </Card>

            <Card variant="elevated" padding="lg">
              <h3 className="font-serif font-semibold text-foreground mb-2">Consultations</h3>
              <p className="text-muted">
                Complimentary consultations are available for color corrections, major
                transformations, and bridal services. During your consultation, we will
                discuss your goals, assess your hair, and provide a customized quote.
              </p>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
