'use client';

import { useEffect, useRef, useState } from 'react';
import { Award, BadgeCheck, GraduationCap, HeartHandshake } from 'lucide-react';
import { Container } from '@/components/ui/container';

const PROPRIETOR_IMAGE = '/images/proprietor.jpg';
// Local founder photo source: public/images/proprietor.HEIC
// The browser-compatible JPEG is public/images/proprietor.jpg.

const PROPRIETOR_NAME = 'Meet the Founder';

const ACHIEVEMENTS = [
  { metric: '1000+', label: 'Students Trained', icon: GraduationCap },
  { metric: '500+', label: 'Bridal Makeups', icon: HeartHandshake },
  { metric: '15+ Years', label: 'Industry Experience', icon: Award },
  { metric: '100%', label: 'Certified Luxury Products', icon: BadgeCheck },
];

export function Proprietor() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const statDelays = ['100ms', '220ms', '340ms', '460ms'];

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#F7F8F6]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-2">
            <div className="inline-flex items-center px-4 py-2 mb-6 bg-white rounded-full border border-[#E2E8E4]">
              <span className="text-xs sm:text-sm tracking-[0.2em] uppercase font-medium text-[#2C4A3E]">
                The Artist Behind Glamup
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-[#2C4A3E] mb-6">
              {PROPRIETOR_NAME}
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#526058] mb-8 max-w-xl">
              Ms. Ramya is a visionary beauty entrepreneur with a passion for empowering individuals through the art of makeup and skincare.
              <br />
              Her passion for beauty is rooted in helping every person feel confident,
              celebrated, and completely themselves.
              <br />
              With an artist&apos;s eye and a deeply personal approach, she brings refined
              technique and warm artistry to every look at GlamupBeauty.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((achievement, index) => {
                const Icon = achievement.icon;

                return (
                  <div
                    key={achievement.label}
                    className={`bg-white border border-[#E2E8E4] rounded-2xl p-5 shadow-sm transition-all duration-700 ease-out ${
                      isVisible
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-10'
                    }`}
                    style={{ transitionDelay: statDelays[index] }}
                  >
                    <Icon className="w-5 h-5 mb-3 text-[#2C4A3E]" strokeWidth={1.7} />
                    <p className="text-2xl font-serif font-semibold text-[#2C4A3E] mb-1">
                      {achievement.metric}
                    </p>
                    <p className="text-sm text-[#526058]">{achievement.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="order-1 lg:order-1">
            <div className="aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-xl border-4 border-white relative">
              <div className="grid grid-cols-8 grid-rows-8 w-full h-full">
                {Array.from({ length: 64 }, (_, i) => {
                  const row = Math.floor(i / 8);
                  const col = i % 8;
                  const offsetX = col % 2 === 0 ? -28 : 28;
                  const offsetY = row % 2 === 0 ? -28 : 28;

                  return (
                    <div
                      key={i}
                      className="w-full h-full"
                      style={{
                        backgroundImage: `url(${PROPRIETOR_IMAGE})`,
                        backgroundSize: '800% 800%',
                        backgroundPosition: `${(col / 7) * 100}% ${(row / 7) * 100}%`,
                        backgroundRepeat: 'no-repeat',
                        transform: isVisible
                          ? 'translate(0, 0) scale(1)'
                          : `translate(${offsetX}px, ${offsetY}px) scale(0.8)`,
                        opacity: isVisible ? 1 : 0,
                        transition: 'all 800ms cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: `${i * 28}ms`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
