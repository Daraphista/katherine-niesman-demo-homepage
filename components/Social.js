'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Instagram, Youtube, Linkedin, Facebook } from 'lucide-react';

const socials = [
  { name: 'Instagram', icon: Instagram, count: '18.4k followers', link: '#' },
  { name: 'Facebook', icon: Facebook, count: '11.2k followers', link: '#' },
  { name: 'YouTube', icon: Youtube, count: '4.8k subscribers', link: '#' },
  { name: 'LinkedIn', icon: Linkedin, count: '3.6k connections', link: '#' },
];

export default function Social() {
  return (
    <section className="relative section-padding text-white overflow-hidden">
      {/* Background Image — Treatment C: gradient top-to-bottom */}
      <Image
        src="/images/stock/luxury-exterior-7.png"
        alt="Luxury North Texas property exterior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/65 to-black/80" />

      <div className="max-w-7xl mx-auto relative z-10">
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
            className="text-4xl md:text-6xl font-serif"
          >
            Follow the Listings
          </motion.h2>
          <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">Stay connected across platforms</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          {socials.map((social, idx) => (
            <motion.a
              key={social.name}
              href={social.link}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-all duration-500">
                <social.icon size={24} strokeWidth={1.5} />
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-sm">{social.count}</p>
                <p className="text-[10px] uppercase tracking-widest text-white/50 group-hover:text-brand-gold transition-colors">{social.name}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
