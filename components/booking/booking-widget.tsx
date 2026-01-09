'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  User,
  Scissors,
  ChevronRight,
  ChevronLeft,
  Check,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { siteConfig, serviceCategories, stylists } from '@/lib/config';

type BookingStep = 'service' | 'stylist' | 'datetime' | 'confirm';

interface BookingData {
  service: string | null;
  category: string | null;
  stylist: string | null;
  date: string | null;
  time: string | null;
}

export function BookingWidget() {
  const [currentStep, setCurrentStep] = useState<BookingStep>('service');
  const [bookingData, setBookingData] = useState<BookingData>({
    service: null,
    category: null,
    stylist: null,
    date: null,
    time: null,
  });

  const steps = [
    { id: 'service', label: 'Service', icon: Scissors },
    { id: 'stylist', label: 'Stylist', icon: User },
    { id: 'datetime', label: 'Date & Time', icon: Calendar },
    { id: 'confirm', label: 'Confirm', icon: Check },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  const goToNextStep = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id as BookingStep);
    }
  };

  const goToPrevStep = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id as BookingStep);
    }
  };

  const handleServiceSelect = (category: string, service: string) => {
    setBookingData({ ...bookingData, category, service });
    goToNextStep();
  };

  const handleStylistSelect = (stylist: string) => {
    setBookingData({ ...bookingData, stylist });
    goToNextStep();
  };

  const handleDateTimeSelect = (date: string, time: string) => {
    setBookingData({ ...bookingData, date, time });
    goToNextStep();
  };

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <Container size="md">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-primary-600 font-medium">
            Book Your Visit
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-noir mt-4 mb-6">
            Schedule an Appointment
          </h2>
          <p className="text-charcoal/70 max-w-xl mx-auto">
            Choose your service, select your preferred stylist, and pick a time that works for you.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStepIndex;
              const isCompleted = index < currentStepIndex;

              return (
                <div key={step.id} className="flex-1 relative">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                          : isCompleted
                          ? 'bg-primary-500 text-white'
                          : 'bg-white text-charcoal/40 border-2 border-blush-200'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </div>
                    <span
                      className={`mt-2 text-xs font-medium hidden sm:block ${
                        isActive || isCompleted ? 'text-noir' : 'text-charcoal/40'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`absolute top-6 left-1/2 w-full h-0.5 transition-colors duration-300 ${
                        isCompleted ? 'bg-primary-500' : 'bg-blush-200'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Step Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentStep === 'service' && (
            <ServiceStep onSelect={handleServiceSelect} />
          )}
          {currentStep === 'stylist' && (
            <StylistStep
              onSelect={handleStylistSelect}
              onBack={goToPrevStep}
            />
          )}
          {currentStep === 'datetime' && (
            <DateTimeStep
              onSelect={handleDateTimeSelect}
              onBack={goToPrevStep}
            />
          )}
          {currentStep === 'confirm' && (
            <ConfirmStep bookingData={bookingData} onBack={goToPrevStep} />
          )}
        </motion.div>
      </Container>
    </section>
  );
}

function ServiceStep({
  onSelect,
}: {
  onSelect: (category: string, service: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {!selectedCategory ? (
        <>
          <h3 className="text-xl font-serif font-semibold text-noir text-center mb-6">
            Select a Service Category
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {serviceCategories.map((category) => (
              <button
                key={category.slug}
                onClick={() => setSelectedCategory(category.slug)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-white font-medium">{category.name}</span>
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setSelectedCategory(null)}
              className="p-2 hover:bg-blush-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-serif font-semibold text-noir">
              Select a Service
            </h3>
          </div>
          <div className="space-y-3">
            {serviceCategories
              .find((c) => c.slug === selectedCategory)
              ?.services.map((service) => (
                <button
                  key={service.name}
                  onClick={() => onSelect(selectedCategory, service.name)}
                  className="w-full flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-all duration-300 group"
                >
                  <div className="text-left">
                    <span className="font-medium text-noir group-hover:text-primary-600 transition-colors">
                      {service.name}
                    </span>
                    <div className="flex items-center gap-3 mt-1 text-sm text-charcoal/60">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {service.duration}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-serif font-semibold text-primary-600">
                      {service.price}
                    </span>
                    <ChevronRight className="w-5 h-5 text-charcoal/30 group-hover:text-primary-500 transition-colors" />
                  </div>
                </button>
              ))}
          </div>
        </>
      )}
    </div>
  );
}

function StylistStep({
  onSelect,
  onBack,
}: {
  onSelect: (stylist: string) => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-blush-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="text-xl font-serif font-semibold text-noir">
          Choose Your Stylist
        </h3>
      </div>

      {/* No Preference Option */}
      <button
        onClick={() => onSelect('No Preference')}
        className="w-full flex items-center justify-between p-4 bg-white rounded-xl hover:shadow-md transition-all duration-300 group border-2 border-dashed border-blush-200 hover:border-primary-300"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blush-100 flex items-center justify-center">
            <User className="w-6 h-6 text-charcoal/40" />
          </div>
          <span className="font-medium text-charcoal/70 group-hover:text-primary-600 transition-colors">
            No Preference - First Available
          </span>
        </div>
        <ChevronRight className="w-5 h-5 text-charcoal/30 group-hover:text-primary-500 transition-colors" />
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stylists.map((stylist) => (
          <button
            key={stylist.slug}
            onClick={() => onSelect(stylist.name)}
            className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-md transition-all duration-300 group text-left"
          >
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={stylist.image}
                alt={stylist.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-grow min-w-0">
              <span className="font-medium text-noir group-hover:text-primary-600 transition-colors block">
                {stylist.name}
              </span>
              <span className="text-sm text-charcoal/60 truncate block">
                {stylist.title}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-charcoal/30 group-hover:text-primary-500 transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}

function DateTimeStep({
  onSelect,
  onBack,
}: {
  onSelect: (date: string, time: string) => void;
  onBack: () => void;
}) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Generate next 7 days
  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return {
      value: date.toISOString().split('T')[0],
      label: date.toLocaleDateString('en-US', { weekday: 'short' }),
      day: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' }),
    };
  });

  // Available time slots
  const timeSlots = [
    '9:00 AM',
    '9:30 AM',
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '11:30 AM',
    '12:00 PM',
    '1:00 PM',
    '1:30 PM',
    '2:00 PM',
    '2:30 PM',
    '3:00 PM',
    '3:30 PM',
    '4:00 PM',
    '4:30 PM',
    '5:00 PM',
  ];

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      onSelect(selectedDate, selectedTime);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-blush-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="text-xl font-serif font-semibold text-noir">
          Select Date & Time
        </h3>
      </div>

      {/* Date Selection */}
      <div>
        <p className="text-sm font-medium text-charcoal/60 mb-3">Select Date</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {dates.map((date) => (
            <button
              key={date.value}
              onClick={() => setSelectedDate(date.value)}
              className={`flex-shrink-0 w-20 py-3 rounded-xl transition-all duration-300 ${
                selectedDate === date.value
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'bg-white text-charcoal hover:bg-blush-50'
              }`}
            >
              <span className="block text-xs">{date.label}</span>
              <span className="block text-2xl font-semibold mt-1">{date.day}</span>
              <span className="block text-xs mt-1">{date.month}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time Selection */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm font-medium text-charcoal/60 mb-3">Select Time</p>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-2 px-3 rounded-lg text-sm transition-all duration-300 ${
                  selectedTime === time
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'bg-white text-charcoal hover:bg-blush-50'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Continue Button */}
      {selectedDate && selectedTime && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4"
        >
          <Button variant="rose" fullWidth onClick={handleContinue}>
            Continue
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}

function ConfirmStep({
  bookingData,
  onBack,
}: {
  bookingData: BookingData;
  onBack: () => void;
}) {
  const formattedDate = bookingData.date
    ? new Date(bookingData.date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-blush-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="text-xl font-serif font-semibold text-noir">
          Confirm Your Appointment
        </h3>
      </div>

      <Card variant="bordered" padding="lg">
        <div className="space-y-4">
          <div className="flex justify-between items-start pb-4 border-b border-blush-100">
            <div>
              <span className="text-sm text-charcoal/60">Service</span>
              <p className="font-medium text-noir mt-1">{bookingData.service}</p>
              <p className="text-sm text-charcoal/60">{bookingData.category}</p>
            </div>
            <Scissors className="w-5 h-5 text-primary-500" />
          </div>

          <div className="flex justify-between items-start pb-4 border-b border-blush-100">
            <div>
              <span className="text-sm text-charcoal/60">Stylist</span>
              <p className="font-medium text-noir mt-1">{bookingData.stylist}</p>
            </div>
            <User className="w-5 h-5 text-primary-500" />
          </div>

          <div className="flex justify-between items-start pb-4 border-b border-blush-100">
            <div>
              <span className="text-sm text-charcoal/60">Date</span>
              <p className="font-medium text-noir mt-1">{formattedDate}</p>
            </div>
            <Calendar className="w-5 h-5 text-primary-500" />
          </div>

          <div className="flex justify-between items-start">
            <div>
              <span className="text-sm text-charcoal/60">Time</span>
              <p className="font-medium text-noir mt-1">{bookingData.time}</p>
            </div>
            <Clock className="w-5 h-5 text-primary-500" />
          </div>
        </div>
      </Card>

      <div className="bg-blush-50 rounded-xl p-4">
        <p className="text-sm text-charcoal/70">
          To complete your booking, you will be redirected to our secure booking platform
          or you can call us directly.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
          <Button variant="rose" fullWidth>
            Complete Booking Online
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </a>
        <a href={`tel:${siteConfig.phone}`} className="sm:flex-shrink-0">
          <Button variant="outline" fullWidth className="sm:w-auto">
            <Phone className="w-5 h-5 mr-2" />
            Call to Book
          </Button>
        </a>
      </div>
    </div>
  );
}

// Simple CTA Version for homepage
export function BookingCTA() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-r from-noir via-charcoal to-noir relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-rose-gold-400/20 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm tracking-[0.3em] uppercase text-rose-gold-400 font-medium">
              Ready for Your Transformation?
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 mb-6">
              Book Your Experience Today
            </h2>
            <p className="text-lg text-white/70 mb-10">
              Take the first step toward looking and feeling your absolute best.
              Our talented team is ready to create a look you will love.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/book">
                <Button variant="rose" size="lg" className="group">
                  Book Online
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href={`tel:${siteConfig.phone}`}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white hover:text-noir"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  {siteConfig.phone}
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
