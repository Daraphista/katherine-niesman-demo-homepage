'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

/* NEW SECTION */
export default function FeaturedVideos() {
  return (
    <section className="relative section-padding text-white overflow-hidden">
      {/* Background Image — Treatment C: gradient top-to-bottom */}
      <Image
        src="/images/stock/luxury-exterior-5.jpg"
        alt="Luxury North Texas property exterior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/85" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Example Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
            <span>✦</span>
            <span>Example Section — This is a preview of what this section could look like on your site</span>
          </div>
        </div>

        <div className="magazine-grid items-center">
          <div className="md:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">
                Inside the Listings
              </h2>
              <p className="text-white/70 text-sm leading-relaxed font-light max-w-md">
                Step inside Collin County&apos;s most compelling properties — cinematic walkthroughs, neighborhood overviews, and market updates from Katherine directly.
              </p>
              <a href="#" className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold border-b border-brand-gold pb-1 hover:text-brand-gold transition-colors">
                Visit Our YouTube Channel
              </a>
            </motion.div>
          </div>

          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative aspect-video overflow-hidden group cursor-pointer border border-white/10"
            >
              <Image
                src="/images/stock/luxury-interior-3.png"
                alt="Featured property video thumbnail"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border-2 border-white/60 flex items-center justify-center group-hover:border-brand-gold group-hover:bg-brand-gold/20 transition-all duration-500">
                  <Play size={28} className="text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-xs uppercase tracking-widest font-medium">Featured Listing Walkthrough</p>
                <p className="text-white/50 text-[10px] uppercase tracking-wider mt-1">McKinney, TX</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
