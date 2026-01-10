'use client';

import { motion } from 'framer-motion';
import { Crown, Gift, Star, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { loyaltyTiers } from '@/lib/config';

export function LoyaltySection() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-glamour">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-rose-700 font-medium mb-4">
            Rewards Program
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-noir mb-6">
            Blush Rewards
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Earn points with every visit and unlock exclusive perks as you level up.
            Because beauty should be rewarding.
          </p>
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-display text-noir mb-2">Earn Points</h3>
            <p className="text-charcoal/70">
              Earn 1 point for every $1 spent on services and products
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-8 h-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-display text-noir mb-2">Level Up</h3>
            <p className="text-charcoal/70">
              Unlock new tiers with exclusive benefits and perks
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blush-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-8 h-8 text-rose-600" />
            </div>
            <h3 className="text-xl font-display text-noir mb-2">Redeem</h3>
            <p className="text-charcoal/70">
              Use points for services, products, or exclusive experiences
            </p>
          </div>
        </motion.div>

        {/* Loyalty Tiers */}
        <div className="grid md:grid-cols-3 gap-8">
          {loyaltyTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 h-full flex flex-col"
                style={{
                  borderTop: `4px solid ${tier.color}`,
                }}
              >
                {/* Header */}
                <div className="p-6 pb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${tier.color}40` }}
                  >
                    {index === 0 && <Star className="w-7 h-7" style={{ color: tier.color === '#fce7f3' ? '#9f1239' : tier.color }} />}
                    {index === 1 && <Sparkles className="w-7 h-7" style={{ color: tier.color }} />}
                    {index === 2 && <Crown className="w-7 h-7" style={{ color: tier.color }} />}
                  </div>
                  <h3 className="text-2xl font-display text-noir mb-1">{tier.name}</h3>
                  <p className="text-sm text-charcoal/60">
                    {tier.pointsRequired === 0
                      ? 'Start here'
                      : `${tier.pointsRequired.toLocaleString()} points to unlock`}
                  </p>
                </div>

                {/* Benefits */}
                <div className="px-6 pb-6 flex-grow">
                  <ul className="space-y-3">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ backgroundColor: `${tier.color}40` }}
                        >
                          <Check className="w-3 h-3" style={{ color: tier.color === '#fce7f3' ? '#9f1239' : tier.color }} />
                        </div>
                        <span className="text-sm text-charcoal/70">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-charcoal/70 mb-4">
            Join for free with your first appointment
          </p>
          <Button variant="rose" size="lg" className="group">
            Join Blush Rewards
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
