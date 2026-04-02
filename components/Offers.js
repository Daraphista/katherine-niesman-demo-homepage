'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Users, Home, MapPin, LayoutGrid, Award, TrendingUp, Search, Star } from 'lucide-react';

const services = [
  { name: 'Buyer Representation', icon: Users },
  { name: 'Seller Representation', icon: Home },
  { name: 'Relocation Services', icon: MapPin },
  { name: 'New Construction Advisory', icon: LayoutGrid },
  { name: 'Luxury Listings', icon: Award },
  { name: 'Investment Properties', icon: TrendingUp },
  { name: 'Pricing & Valuation', icon: Search },
  { name: 'Home Preparation & Staging', icon: Star },
];

export default function Offers() {
  return (
    <section className="relative section-padding text-white overflow-hidden">
      {/* Background Image — Treatment D: side gradient */}
      <Image
        src="/images/stock/luxury-exterior-6.png"
        alt="Luxury North Texas property"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="magazine-grid items-center mb-20">
          <div className="md:col-span-6">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-serif leading-tight"
            >
              How Katherine <br /> Works for You
            </motion.h2>
          </div>
          <div className="md:col-span-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-sm md:text-base leading-relaxed font-light"
            >
              Representation that covers every angle — from first showing to final walkthrough and beyond.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {services.map((service, idx) => (
            <motion.a
              key={service.name}
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-brand-navy/60 backdrop-blur-sm p-10 flex flex-col items-center justify-center text-center group hover:bg-brand-gold transition-all duration-500 aspect-square"
            >
              <service.icon size={32} strokeWidth={1} className="mb-6 text-brand-gold group-hover:text-white transition-colors" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold group-hover:translate-y-[-5px] transition-transform duration-500">
                {service.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
