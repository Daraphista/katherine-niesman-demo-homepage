'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactForm() {
  return (
    <section className="relative section-padding overflow-hidden" id="contact">
      {/* Background Image — Treatment A: dark overlay */}
      <Image
        src="/images/stock/luxury-interior-5.png"
        alt="Luxury home interior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/75" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="magazine-grid">
          {/* Left Side: Agent Info */}
          <div className="md:col-span-5 space-y-12 text-white">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">Let&apos;s Talk</h2>
              <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                Whether you&apos;re buying, selling, or relocating — the conversation starts here. Katherine responds to every inquiry personally.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <p className="text-white/70 text-sm">(469) 734-7977</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={18} className="text-brand-gold shrink-0" />
                <p className="text-white/70 text-sm">katherineniesman@ebby.com</p>
              </div>
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-brand-gold shrink-0 mt-1" />
                <p className="text-white/70 text-sm">6051 W Virginia Parkway #100<br />McKinney, TX 75071</p>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="md:col-span-7 bg-white p-8 md:p-16 shadow-2xl">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/40">Full Name</label>
                  <input
                    type="text"
                    placeholder="Jane Smith"
                    className="w-full border-b border-brand-navy/10 py-3 focus:border-brand-gold outline-none transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/40">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full border-b border-brand-navy/10 py-3 focus:border-brand-gold outline-none transition-colors text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/40">Email Address</label>
                <input
                  type="email"
                  placeholder="jane@example.com"
                  className="w-full border-b border-brand-navy/10 py-3 focus:border-brand-gold outline-none transition-colors text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/40">How can Katherine help you?</label>
                <textarea
                  placeholder="Tell us about your real estate goals..."
                  rows={4}
                  className="w-full border-b border-brand-navy/10 py-3 focus:border-brand-gold outline-none transition-colors text-sm resize-none"
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-brand-navy text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-gold transition-colors duration-500"
              >
                Send Message
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
