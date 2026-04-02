'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image — Treatment C: gradient top-to-bottom */}
      <Image
        src="/images/stock/luxury-interior-3.png"
        alt="Luxury North Texas home interior"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="space-y-6"
        >
          <h1 className="text-white text-5xl md:text-8xl lg:text-9xl font-serif tracking-tighter">
            Katherine Niesman
          </h1>
          <p className="text-white/80 text-xs md:text-sm uppercase tracking-[0.5em] font-light max-w-2xl mx-auto leading-relaxed">
            North Texas&apos;s Most Trusted Name in Real Estate
          </p>
          <p className="text-white/60 text-[10px] md:text-xs tracking-[0.2em] font-light max-w-xl mx-auto leading-relaxed">
            #1 Individual Agent in McKinney &nbsp;·&nbsp; $600M+ in Career Closed Sales &nbsp;·&nbsp; Your Collin County Expert Since 2003
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="pt-8"
          >
            <button className="px-10 py-4 border border-white/30 text-white text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-brand-navy transition-all duration-500">
              View Active Listings
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[8px] uppercase tracking-[0.4em] text-white/50">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </motion.div>
    </section>
  );
}
