'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Smartphone } from 'lucide-react';

/* NEW SECTION */
export default function AppSpotlight() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background Image — Treatment B: light/frosted overlay */}
      <Image
        src="/images/stock/luxury-exterior.webp"
        alt="Luxury North Texas property exterior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Example Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
            <span>✦</span>
            <span>Example Section — This is a preview of what this section could look like on your site</span>
          </div>
        </div>

        <div className="magazine-grid items-center">
          <div className="md:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">Mobile App</p>
              <h2 className="text-4xl md:text-6xl font-serif text-brand-navy leading-tight">
                Your Search, <br /> Simplified
              </h2>
              <p className="text-brand-navy/60 text-sm leading-relaxed font-light max-w-lg">
                Browse active listings, save your favorites, and get real-time alerts when new properties hit the Collin County market. The Collin Home Search app connects you to live MLS data with neighborhood context you won&apos;t find on the big portals — built for buyers who don&apos;t want to wait.
              </p>
              <a href="#" className="inline-flex items-center gap-4 px-8 py-4 bg-brand-navy text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-gold transition-all duration-500">
                <Smartphone size={16} />
                Download on the App Store
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-5"
          >
            <div className="relative aspect-[3/4] max-w-xs mx-auto overflow-hidden border border-brand-navy/10 shadow-2xl">
              <Image
                src="/images/stock/luxury-interior-2.png"
                alt="App interface preview"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-brand-navy/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm p-6 mx-6 shadow-xl">
                  <p className="text-brand-navy text-[10px] uppercase tracking-widest font-bold text-center">Collin Home Search</p>
                  <p className="text-brand-gold text-xs text-center mt-1 font-serif italic">Live MLS · North Texas</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
