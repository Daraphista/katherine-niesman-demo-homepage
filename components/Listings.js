'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const properties = [
  {
    id: 1,
    label: 'Active Listings',
    location: 'McKinney, TX',
    image: '/images/stock/luxury-exterior-4.webp',
    alt: 'Luxury McKinney estate exterior',
  },
  {
    id: 2,
    label: 'Recently Sold',
    location: 'Collin County, TX',
    image: '/images/stock/luxury-interior.png',
    alt: 'Luxury Collin County home interior',
  },
  {
    id: 3,
    label: 'Priority Access',
    location: 'North Texas',
    image: '/images/stock/luxury-exterior-6.png',
    alt: 'Luxury North Texas property exterior',
  },
];

export default function Listings() {
  return (
    <section className="section-padding bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-serif text-brand-navy leading-tight">
              Current <br /> Listings
            </h2>
            <p className="text-brand-navy/60 text-sm font-light max-w-md leading-relaxed">
              From McKinney estates to Collin County communities — properties represented with precision.
            </p>
            <div className="flex gap-6 text-[10px] uppercase tracking-widest font-semibold text-brand-gold">
              <a href="#" className="hover:underline">Active Listings</a>
              <a href="#" className="hover:underline">Recently Sold</a>
              <a href="#" className="hover:underline">Priority Access</a>
            </div>
          </motion.div>

          <motion.a
            href="/listings"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold group"
          >
            View All Listings
            <div className="w-10 h-10 rounded-full border border-brand-navy/20 flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all duration-300">
              <ArrowRight size={16} />
            </div>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {properties.map((prop, idx) => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-6">
                <Image
                  src={prop.image}
                  alt={prop.alt}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent opacity-60" />
                <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/40 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="px-6 py-3 border border-white text-white text-[10px] uppercase tracking-widest">View Details</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-brand-gold text-2xl font-serif">{prop.label}</p>
                <p className="text-brand-navy/50 text-xs uppercase tracking-widest">{prop.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
