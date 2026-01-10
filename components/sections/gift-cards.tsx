'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Heart, Send, CreditCard, ArrowRight, Check } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { giftCardAmounts, GiftCard } from '@/lib/config';

export function GiftCardsSection() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(null);
  };

  const finalAmount = customAmount ? parseInt(customAmount) : selectedAmount;

  return (
    <section id="gift-cards" className="py-24 lg:py-32 bg-noir text-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-sm tracking-[0.3em] uppercase text-gold-400 font-medium mb-4">
              Give The Gift Of Beauty
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white mb-6">
              Gift Cards
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-blush-400 via-rose-500 to-gold-500 rounded-full mb-6" />

            <p className="text-lg text-white/70 mb-8">
              Treat someone special to a day of pampering and transformation.
              Our digital gift cards are delivered instantly via email.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blush-500/20 rounded-full flex items-center justify-center">
                  <Send className="w-5 h-5 text-blush-300" />
                </div>
                <span className="text-white/80">Instant email delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold-500/20 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-gold-400" />
                </div>
                <span className="text-white/80">Personalized message included</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-500/20 rounded-full flex items-center justify-center">
                  <Gift className="w-5 h-5 text-rose-400" />
                </div>
                <span className="text-white/80">Valid for all services & products</span>
              </div>
            </div>

            {/* Gift Card Preview */}
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-blush-400 via-rose-500 to-gold-500 rounded-2xl blur opacity-50" />
              <div className="relative bg-gradient-to-br from-noir via-charcoal to-noir rounded-2xl p-8 border border-white/10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-display text-white">Blush Beauty Bar</h3>
                    <p className="text-sm text-white/60">Gift Card</p>
                  </div>
                  <Gift className="w-8 h-8 text-gold-400" />
                </div>
                <div className="text-4xl font-display text-gold-400">
                  ${finalAmount || '---'}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-8 text-noir">
              <h3 className="text-2xl font-display text-noir mb-6">Purchase Gift Card</h3>

              {/* Amount Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-3">
                  Select Amount
                </label>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  {giftCardAmounts.map((card) => (
                    <button
                      key={card.id}
                      onClick={() => handleAmountSelect(card.amount)}
                      className={`relative py-3 px-4 rounded-xl border-2 transition-all duration-300 ${
                        selectedAmount === card.amount
                          ? 'border-rose-500 bg-rose-50'
                          : 'border-blush-200 hover:border-rose-300'
                      }`}
                    >
                      {card.popular && (
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gold-500 text-noir text-xs px-2 py-0.5 rounded-full font-medium">
                          Popular
                        </span>
                      )}
                      <span className="font-display text-lg">${card.amount}</span>
                      {selectedAmount === card.amount && (
                        <Check className="absolute top-2 right-2 w-4 h-4 text-rose-600" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/50">$</span>
                  <input
                    type="number"
                    placeholder="Custom amount"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    className="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-blush-200 focus:border-rose-500 focus:ring-0 outline-none transition-colors"
                    min="25"
                    max="1000"
                  />
                </div>
              </div>

              {/* Recipient Email */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Recipient Email
                </label>
                <input
                  type="email"
                  placeholder="friend@email.com"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-blush-200 focus:border-rose-500 focus:ring-0 outline-none transition-colors"
                />
              </div>

              {/* Sender Name */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-blush-200 focus:border-rose-500 focus:ring-0 outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Personal Message (optional)
                </label>
                <textarea
                  placeholder="Add a special message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-blush-200 focus:border-rose-500 focus:ring-0 outline-none transition-colors resize-none"
                />
              </div>

              {/* Purchase Button */}
              <Button variant="rose" fullWidth size="lg" className="group">
                <CreditCard className="w-5 h-5 mr-2" />
                Purchase ${finalAmount || 0} Gift Card
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <p className="text-xs text-charcoal/50 text-center mt-4">
                Gift cards never expire. Can be used for any service or product.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
