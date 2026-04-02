'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Katherine stayed consistently connected — checking in weekly, keeping us informed and reassured every step of the way. In just two days of showings, we found our home. Her knowledge of Dallas, including new and up-and-coming areas, is truly impressive.",
    author: 'Vivian & Michael Y.',
    role: 'Corporate relocation clients, Orlando to Dallas',
  },
  {
    text: "Katherine leveraged her extensive Ebby network to quickly identify an ideal buyer who brought us an excellent offer, and we closed the sale of our home much faster than we ever thought possible, especially in today's tricky market.",
    author: 'Liz S.',
    role: 'Seller, McKinney',
  },
  {
    text: "She carefully watched over my best interest at all times. I find her extremely confident as well as malleable when necessary. She has proven herself again and again — always available, no matter what time of day or night.",
    author: 'Donna C.',
    role: 'Repeat client, 5 transactions over 20 years',
  },
  {
    text: "Katherine didn't just find us a house — she helped us find our home and welcomed us to Texas with open arms. Her ability to navigate complex situations while maintaining her professional composure and warm demeanor truly sets her apart.",
    author: 'Mike & Debbie B.',
    role: 'Relocation clients, California to North Texas',
  },
  {
    text: "Katherine's knowledge, experience, and work ethic are so far beyond what we have seen with other agents in other markets that we will never use anyone else in North Texas. We cannot thank nor praise her enough.",
    author: 'Cyrus T.',
    role: 'Repeat client, 3 transactions in 6 years',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative section-padding text-white overflow-hidden">
      {/* Background Image — Treatment C: gradient top-to-bottom */}
      <Image
        src="/images/stock/luxury-interior.png"
        alt="Luxury home interior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/80" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="magazine-grid items-center">
          <div className="md:col-span-5 mb-12 md:mb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square"
            >
              <Image
                src="/images/stock/luxury-exterior-4.webp"
                alt="North Texas luxury property"
                fill
                className="object-cover grayscale opacity-50"
              />
              <div className="absolute inset-0 border-[20px] border-brand-gold/20 -m-6 pointer-events-none"></div>
            </motion.div>
          </div>

          <div className="md:col-span-7 md:pl-12">
            <div className="space-y-12">
              <div className="space-y-4">
                <Quote size={60} className="text-brand-gold opacity-30" />
                <h2 className="text-4xl md:text-6xl font-serif">What Clients <br /> Say</h2>
              </div>

              <div className="relative min-h-[200px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                  >
                    <p className="text-xl md:text-2xl font-light italic leading-relaxed text-white/80">
                      &ldquo;{testimonials[current].text}&rdquo;
                    </p>
                    <div>
                      <p className="text-brand-gold font-bold uppercase tracking-widest text-sm">{testimonials[current].author}</p>
                      <p className="text-white/40 text-xs uppercase tracking-widest mt-1">{testimonials[current].role}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-8 pt-8">
                <div className="flex gap-4">
                  <button onClick={prev} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={next} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all">
                    <ChevronRight size={20} />
                  </button>
                </div>
                <a href="/testimonials" className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-brand-gold pb-1 hover:text-brand-gold transition-colors">
                  Read More Reviews
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
