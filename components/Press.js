'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

const press = [
  {
    publication: 'REAL Trends',
    description: 'Named "America\'s Best Real Estate Agent" in Texas',
    image: '/images/stock/luxury-interior-2.png',
    alt: 'Luxury home interior — REAL Trends feature',
  },
  {
    publication: 'D Magazine',
    description: 'Best of D Magazine honoree since 2013',
    image: '/images/stock/luxury-exterior-7.png',
    alt: 'Luxury North Texas property — D Magazine feature',
  },
  {
    publication: 'Texas Monthly',
    description: 'Five Star Professional Real Estate Agent',
    image: '/images/stock/luxury-interior-5.png',
    alt: 'Luxury home interior — Texas Monthly feature',
  },
  {
    publication: 'RealTrends Verified',
    description: 'No. 1 Individual Volume in McKinney',
    image: '/images/stock/luxury-exterior-3.jpg',
    alt: 'Luxury McKinney estate — RealTrends Verified',
  },
  {
    publication: 'DFW Agent Magazine',
    description: 'Featured in the 2024 "Who\'s Who" issue',
    image: '/images/stock/luxury-exterior-8.png',
    alt: 'Luxury DFW property — DFW Agent Magazine feature',
  },
];

export default function Press() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-brand-navy"
          >
            As Seen In
          </motion.h2>
          <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">Press & Media Highlights</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {press.map((item, idx) => (
            <motion.a
              key={item.publication}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group block space-y-6"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent" />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[8px] uppercase tracking-widest font-bold text-brand-navy">
                  {item.publication}
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-serif text-brand-navy group-hover:text-brand-gold transition-colors leading-snug">
                  {item.description}
                </h3>
                <span className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/40 group-hover:text-brand-navy transition-colors flex items-center gap-2">
                  Read Article <div className="w-6 h-px bg-brand-navy/20 group-hover:w-12 transition-all duration-500"></div>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
