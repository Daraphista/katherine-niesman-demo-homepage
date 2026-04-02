'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

/* NEW SECTION */
export default function MagazineSpotlight() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image — Treatment D: side gradient (image right, content left) */}
      <Image
        src="/images/stock/luxury-interior-3.png"
        alt="Luxury North Texas home interior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-brand-navy/60 to-brand-navy/95" />

      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Example Badge */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
              <span>✦</span>
              <span>Example Section — This is a preview of what this section could look like on your site</span>
            </div>
          </div>

          <div className="max-w-xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">Publication</p>
              <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
                The Collin County <br /> Quarterly
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/70 text-sm leading-relaxed font-light"
            >
              A curated look at the North Texas market, the lifestyle, and the properties defining the region&apos;s next chapter. Each issue features market analysis, neighborhood spotlights, design trends, and an inside look at Katherine&apos;s most notable recent listings.
            </motion.p>

            <motion.a
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold text-white group"
            >
              Read the Latest Issue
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
