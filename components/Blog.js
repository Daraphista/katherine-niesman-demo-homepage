'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

const posts = [
  {
    title: "What's Driving Demand in McKinney's Luxury Market",
    excerpt: 'A look at why Collin County continues to attract buyers from across the country — and what that means for local sellers...',
    image: '/images/stock/luxury-exterior-6.png',
    alt: 'McKinney luxury exterior',
    date: 'March 2026',
  },
  {
    title: 'Relocating to North Texas: A First-Time Buyer Timeline',
    excerpt: 'From first call to closing day — what a typical relocation looks like when you work with an agent who has done it hundreds of times...',
    image: '/images/stock/community-shot.png',
    alt: 'North Texas community',
    date: 'February 2026',
  },
  {
    title: 'New Construction vs. Resale in Collin County',
    excerpt: 'Both options have real advantages depending on your timeline, budget, and goals. Here is how to think through the decision...',
    image: '/images/stock/luxury-exterior-2.webp',
    alt: 'Luxury North Texas exterior',
    date: 'January 2026',
  },
];

export default function Blog() {
  return (
    <section className="section-padding bg-brand-cream/30">
      <div className="max-w-7xl mx-auto">
        {/* Example Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
            <span>✦</span>
            <span>Example Section — This is a preview of what this section could look like on your site</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif text-brand-navy"
            >
              Market <br /> Insights
            </motion.h2>
            <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">
              North Texas trends, neighborhood deep-dives, and guidance from someone who knows the market from the inside.
            </p>
          </div>
          <a href="/blog" className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-brand-navy pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
            Visit the Blog
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {posts.map((post, idx) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer space-y-6"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-brand-navy/0 transition-all duration-500"></div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[9px] uppercase tracking-widest font-bold text-brand-gold">
                  <span>{post.date}</span>
                  <div className="w-1 h-1 rounded-full bg-brand-gold"></div>
                  <span>By Katherine Niesman</span>
                </div>
                <h3 className="text-2xl font-serif text-brand-navy group-hover:text-brand-gold transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-brand-navy/60 text-sm leading-relaxed line-clamp-2 font-light">
                  {post.excerpt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
