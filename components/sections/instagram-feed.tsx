'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Instagram, Heart, ExternalLink } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig, instagramPosts } from '@/lib/config';

export function InstagramFeed() {
  return (
    <section className="py-20 lg:py-28 bg-noir text-white">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-rose-gold-400 to-primary-500 rounded-2xl">
              <Instagram className="w-8 h-8 text-white" />
            </div>
          </div>
          <span className="text-sm tracking-[0.3em] uppercase text-rose-gold-400 font-medium">
            Follow Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-6">
            @luxebeautylounge
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Get inspired by our latest work, behind-the-scenes moments, and beauty tips.
            Follow us for daily doses of glamour!
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square rounded-xl overflow-hidden"
            >
              <Image
                src={post.image}
                alt={`Instagram post ${post.id}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/60 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 text-white">
                  <Heart className="w-5 h-5 fill-white" />
                  <span className="font-medium">{post.likes}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Follow Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white hover:text-noir group"
            >
              <Instagram className="w-5 h-5 mr-2" />
              Follow Us on Instagram
              <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
