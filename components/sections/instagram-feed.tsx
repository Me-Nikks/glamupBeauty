'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Instagram, Heart, ExternalLink, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { FollowerCount } from '@/components/ui/follower-count';
import { siteConfig, instagramPosts } from '@/lib/config';

export function InstagramFeed() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-accent via-accent to-accent rounded-2xl">
              <Instagram className="w-8 h-8 text-white" />
            </div>
          </div>
          <span className="inline-block text-sm tracking-[0.3em] uppercase text-accent font-medium mb-4">
            Follow Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-background mb-6">
            {siteConfig.instagramHandle}
          </h2>
          <p className="text-mist max-w-2xl mx-auto">
            Get inspired by our latest work, behind-the-scenes moments, and beauty tips.
            Follow us for daily doses of glamour!
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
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
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2 text-white">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart className="w-5 h-5 fill-white" />
                      <span className="text-sm font-medium">{post.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Stats & Follow Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          {/* Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div>
              <FollowerCount className="text-3xl font-display text-accent" />
              <p className="text-sm text-mist">Followers</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="text-3xl font-display text-accent">2K+</p>
              <p className="text-sm text-mist">Posts</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="text-3xl font-display text-accent">10M+</p>
              <p className="text-sm text-mist">Impressions</p>
            </div>
          </div>

          {/* Follow Button */}
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="lg"
              className="!border-white/30 !text-white hover:!bg-white hover:!text-primary group"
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
