'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

const stats = [
  { label: 'Career Closed Sales', value: '$600M+' },
  { label: 'Years as a Full-Time REALTOR', value: '22+' },
  { label: 'Transactions Closed', value: '293+' },
  { label: 'Realtors in the U.S.', value: 'Top 1%' },
  { label: 'Individual Agent, McKinney Office (2024)', value: '#1' },
  { label: 'Companywide out of 2,000+ Agents (2024)', value: '#3' },
];

export default function Stats() {
  return (
    <section className="relative section-padding overflow-hidden text-white">
      {/* Background Image — Treatment A: dark overlay */}
      <Image
        src="/images/stock/luxury-exterior-2.webp"
        alt="Luxury North Texas estate"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-serif"
          >
            The Record Speaks
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold"
          >
            Two decades of results, relationship by relationship.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/60 text-sm leading-relaxed font-light max-w-2xl mx-auto"
          >
            Katherine has been the top individual agent at the Ebby Halliday McKinney office since 2007 — a record built on precision pricing, aggressive negotiation, and a client-first approach that turns one transaction into a lifetime of trust.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center space-y-4 group"
            >
              <div className="text-4xl md:text-5xl font-serif text-brand-gold flex items-baseline justify-center gap-1">
                <span className="group-hover:translate-y-[-5px] transition-transform duration-500 block">
                  {stat.value}
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/60 leading-relaxed max-w-[150px] mx-auto">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-24 text-center"
        >
          <a href="/listings" className="px-10 py-4 bg-brand-gold text-white text-[10px] uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-all duration-500">
            View Active Listings
          </a>
        </motion.div>
      </div>
    </section>
  );
}
