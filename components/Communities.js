'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

const communities = [
  {
    name: 'McKinney',
    image: '/images/stock/luxury-exterior-3.jpg',
    alt: 'McKinney luxury estate exterior',
    description: "Katherine's home market and the hub of her practice. From established neighborhoods to new master-planned communities, she knows every enclave, school district, and builder track in the city.",
  },
  {
    name: 'Allen',
    image: '/images/stock/luxury-exterior-8.png',
    alt: 'Allen luxury property exterior',
    description: 'A competitive suburban market with strong appreciation and excellent schools. Katherine has represented buyers and sellers across Allen\'s most established residential corridors.',
  },
  {
    name: 'Prosper',
    image: '/images/stock/luxury-interior-4.png',
    alt: 'Prosper luxury home interior',
    description: "One of North Texas's fastest-growing communities. Katherine has guided clients into Prosper's premier neighborhoods and new construction developments.",
  },
  {
    name: 'Aubrey',
    image: '/images/stock/luxury-exterior-5.jpg',
    alt: 'Aubrey luxury property exterior',
    description: 'Emerging acreage and community living northwest of Frisco. Katherine serves buyers seeking more land and newer construction at accessible price points.',
  },
  {
    name: 'Frisco',
    image: '/images/stock/luxury-exterior.webp',
    alt: 'Frisco luxury property exterior',
    description: "A high-demand market with significant new development activity and strong luxury inventory. Katherine's Ebby Halliday network gives her clients a competitive edge here.",
  },
  {
    name: 'Van Alstyne',
    image: '/images/stock/luxury-interior-3.png',
    alt: 'Van Alstyne luxury home interior',
    description: "Rural property, acreage, and the region's quieter character. Katherine has represented buyers and sellers on complex rural and multi-lot transactions in this market.",
  },
  {
    name: 'Plano',
    image: '/images/stock/luxury-exterior-4.webp',
    alt: 'Plano luxury property exterior',
    description: 'An established North Dallas suburb with deep resale inventory and strong corporate relocation demand. Katherine has served relocation clients throughout the Plano corridor.',
  },
  {
    name: 'Wylie & The Colony',
    image: '/images/stock/luxury-interior.png',
    alt: 'Wylie luxury home interior',
    description: 'Established residential communities east and north of Dallas with strong family buyer demand. Active in both markets.',
  },
];

export default function Communities() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif text-brand-navy"
          >
            Collin County <br /> and Beyond
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold"
          >
            Deep local knowledge across North Texas&apos;s most sought-after communities.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {communities.map((area, idx) => (
            <motion.div
              key={area.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer"
            >
              <Image
                src={area.image}
                alt={area.alt}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-white text-2xl font-serif mb-2 group-hover:translate-y-[-10px] transition-transform duration-500">
                  {area.name}
                </h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                  <p className="text-white/70 text-[10px] uppercase tracking-widest leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
