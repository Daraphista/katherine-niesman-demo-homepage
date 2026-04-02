'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="relative py-24 text-white overflow-hidden">
      {/* Background Image — Treatment D: side gradient */}
      <Image
        src="/images/stock/luxury-exterior-5.jpg"
        alt="Luxury North Texas property exterior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/50" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-12">
        <div className="space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif"
          >
            Stay Ahead of the Market
          </motion.h2>
          <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">Subscribe for market updates and new listings</p>
          <p className="text-white/50 text-sm leading-relaxed max-w-xl mx-auto font-light">
            Market shifts, new listings, and neighborhood insights — delivered to your inbox before they hit the portals.
          </p>
        </div>

        <form className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="First Name"
            className="flex-1 bg-white/5 border border-white/10 px-6 py-4 outline-none focus:border-brand-gold transition-colors text-sm"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="flex-1 bg-white/5 border border-white/10 px-6 py-4 outline-none focus:border-brand-gold transition-colors text-sm"
          />
          <button className="px-12 py-4 bg-brand-gold text-white text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-brand-navy transition-all duration-500">
            Subscribe
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-8 text-[9px] uppercase tracking-widest text-white/40">
          <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
            <input type="checkbox" className="accent-brand-gold" /> I&apos;m interested in buying in North Texas
          </label>
          <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
            <input type="checkbox" className="accent-brand-gold" /> I&apos;m considering selling my home
          </label>
          <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
            <input type="checkbox" className="accent-brand-gold" /> I&apos;m relocating to the Dallas area
          </label>
        </div>
      </div>
    </section>
  );
}
