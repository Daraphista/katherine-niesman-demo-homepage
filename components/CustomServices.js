'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

/* NEW SECTION */
export default function CustomServices() {
  return (
    <section className="relative section-padding text-white overflow-hidden">
      {/* Background Image — Treatment A: dark overlay */}
      <Image
        src="/images/stock/luxury-exterior-4.webp"
        alt="Luxury North Texas estate exterior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/72" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="magazine-grid items-center">
          <div className="md:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">Relocation Concierge</p>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                Moving to Texas? You Need More Than a Map.
              </h2>
            </motion.div>
          </div>

          <div className="md:col-span-6 space-y-8">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/70 text-sm leading-relaxed font-light"
            >
              Katherine has personally relocated multiple times — and she has guided hundreds of families through the same process from states as far as California, Florida, Virginia, and beyond. From your first FaceTime tour to your final walkthrough, she manages every detail: coordinating showings around your travel schedule, acting as your on-the-ground proxy during inspections, navigating corporate relocation timelines, and connecting you with a vetted network of contractors, movers, and service providers when you arrive.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/50 text-sm italic font-light"
            >
              Clients routinely close on homes they&apos;ve never seen in person — because Katherine has already seen them for you.
            </motion.p>
            <motion.a
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold text-white group"
            >
              Start Your Relocation
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-all duration-300">
                <ArrowRight size={16} />
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
