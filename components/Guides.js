'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

/* NEW SECTION */
const guides = [
  "First-Time Buyer's Guide to Collin County",
  "Seller's Roadmap: Pricing, Staging, and Closing",
  'Relocating to McKinney: What to Know Before You Move',
  'Neighborhood Guide: McKinney, Prosper & Allen',
  "New Construction Buyer's Guide",
];

export default function Guides() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image — Treatment A: dark overlay, Pattern A columns */}
      <Image
        src="/images/stock/luxury-interior-4.png"
        alt="Luxury North Texas home interior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/65" />

      {/* Example Badge */}
      <div className="relative z-10 pt-8 px-6 flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
          <span>✦</span>
          <span>Example Section — This is a preview of what this section could look like on your site</span>
        </div>
      </div>

      {/* Section Heading */}
      <div className="relative z-10 text-center py-8 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-serif text-white"
        >
          Your North Texas Playbook
        </motion.h2>
      </div>

      {/* Pattern A: Full-Width Vertical Columns */}
      <div className="relative z-10 grid h-[40vh]" style={{ gridTemplateColumns: `repeat(${guides.length}, 1fr)` }}>
        {guides.map((guide, idx) => (
          <motion.a
            key={guide}
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="flex items-center justify-center border-r border-white/20 last:border-r-0 text-white text-center px-4 hover:bg-white/10 transition-colors duration-300 group"
          >
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] font-light leading-relaxed group-hover:text-brand-gold transition-colors text-center">
              {guide}
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
