'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';

const offices = [
  {
    city: 'McKinney',
    address: '6051 W Virginia Parkway #100, McKinney, TX 75071',
    phone: '(972) 562-3969',
    image: '/images/stock/luxury-exterior-3.jpg',
    alt: 'McKinney office — luxury exterior',
  },
  {
    city: 'Frisco',
    address: '4200 Legacy Drive, Suite 100, Frisco, TX 75034',
    phone: '(972) 555-0183',
    image: '/images/stock/luxury-exterior-8.png',
    alt: 'Frisco office — luxury exterior',
  },
  {
    city: 'Plano',
    address: '8105 Raytheon Road, Suite 200, Plano, TX 75024',
    phone: '(972) 555-0147',
    image: '/images/stock/luxury-interior-4.png',
    alt: 'Plano office — luxury interior',
  },
];

export default function Offices() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Example Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
            <span>✦</span>
            <span>Example Section — This is a preview of what this section could look like on your site</span>
          </div>
        </div>

        <div className="text-center mb-20 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-brand-navy"
          >
            Our Offices
          </motion.h2>
          <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">Strategically located to serve you better</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offices.map((office, idx) => (
            <motion.div
              key={office.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group overflow-hidden border border-brand-navy/5 hover:border-brand-gold transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={office.image}
                  alt={office.alt}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              </div>
              <div className="p-10">
                <h3 className="text-2xl font-serif text-brand-navy mb-8 group-hover:text-brand-gold transition-colors">{office.city}</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin size={18} className="text-brand-gold shrink-0 mt-1" />
                    <p className="text-sm text-brand-navy/60 leading-relaxed">{office.address}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone size={18} className="text-brand-gold shrink-0" />
                    <p className="text-sm text-brand-navy/60">{office.phone}</p>
                  </div>
                </div>
                <div className="mt-10 pt-8 border-t border-brand-navy/5">
                  <a href="#" className="text-[10px] uppercase tracking-widest font-bold text-brand-navy hover:text-brand-gold transition-colors">Get Directions</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
