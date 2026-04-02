'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

const accolades = [
  '#1 McKinney Agent — Ebby Halliday 2024',
  '#3 Companywide out of 2,000+ Agents — 2024',
  '$600M+ Career Closed Sales',
  'Top 1% of Realtors in the U.S.',
  'Top 100 Realtors in Texas',
  'No. 1 Individual Volume in McKinney — RealTrends Verified',
  "America's Best Real Estate Agent — REAL Trends",
  'Best of D Magazine',
  'Five Star Professional — Texas Monthly',
  'Outstanding Customer Service Award — Multiple Years',
  'Top Individual Producer — Ebby McKinney Office Since 2007',
  'Military on the Move Certified',
];

export default function About() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="magazine-grid">
        {/* Image Column — Treatment F: image left */}
        <div className="md:col-span-5 relative h-[600px] md:h-auto">
          <Image
            src="/images/stock/community-shot.png"
            alt="North Texas luxury community"
            fill
            className="object-cover"
          />
        </div>

        {/* Content Column */}
        <div className="md:col-span-7 section-padding flex flex-col justify-center bg-brand-cream/30">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl space-y-8"
          >
            <div className="space-y-2">
              <p className="text-brand-gold text-xs uppercase tracking-[0.4em] font-bold">
                #1 Individual Agent, Ebby Halliday McKinney — 2024
              </p>
              <h2 className="text-4xl md:text-6xl font-serif text-brand-navy leading-tight">
                Katherine <br />
                <span className="italic text-brand-gold/80">Niesman</span>
              </h2>
            </div>

            <div className="space-y-6 text-brand-navy/70 leading-relaxed font-light">
              <p>
                Katherine Niesman has been a full-time REALTOR since 2003 and a consistent top producer across Collin County and within Ebby Halliday Realtors companywide — ranked #3 out of more than 2,000 agents in 2024. With over $600 million in career closed sales, she specializes in residential sales, luxury estates, new construction, and relocation across McKinney, Allen, Prosper, and the broader North Texas market.
              </p>
              <p>
                Before entering real estate, Katherine earned a degree in advertising and public relations and spent years in marketing management in Dallas — skills she applies directly to how she positions and presents every listing.
              </p>
              <p className="italic font-serif text-brand-navy/90 text-lg">
                &ldquo;Clients consistently return for their second, third, and fifth transactions — because Katherine&apos;s standard of service doesn&apos;t end at closing.&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap gap-8 pt-4">
              <a href="/about" className="text-[10px] uppercase tracking-widest font-bold border-b border-brand-gold pb-1 hover:text-brand-gold transition-colors">Read Full Bio</a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Accolades Banner */}
      <div className="py-12 bg-brand-navy overflow-hidden">
        <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <React.Fragment key={i}>
              {accolades.map((item, j) => (
                <React.Fragment key={`${i}-${j}`}>
                  <span className="text-white/60 text-[10px] uppercase tracking-[0.4em] font-medium shrink-0">{item}</span>
                  <span className="text-brand-gold/40 text-xs shrink-0">✦</span>
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </section>
  );
}
