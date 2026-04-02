'use client';

import React from 'react';
import Image from 'next/image';
import { Instagram, Linkedin, Facebook, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative text-white pt-24 pb-12 px-6 md:px-12 lg:px-24">
      {/* Background Image — heavy dark overlay */}
      <Image
        src="/images/stock/luxury-exterior.webp"
        alt="Luxury North Texas exterior"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-brand-navy/92" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-8">
            <div>
              <p className="text-white font-serif text-xl leading-tight">Katherine Niesman</p>
              <p className="text-brand-gold text-xs uppercase tracking-widest mt-1">Ebby Halliday Realtors</p>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Katherine Niesman is a licensed REALTOR® in the state of Texas with Ebby Halliday Realtors — ranked #1 Individual Agent in McKinney and #3 companywide out of 2,000+ agents in 2024.
            </p>
            <div className="flex gap-6">
              <Facebook size={20} className="text-white/40 hover:text-brand-gold cursor-pointer transition-colors" />
              <Instagram size={20} className="text-white/40 hover:text-brand-gold cursor-pointer transition-colors" />
              <Linkedin size={20} className="text-white/40 hover:text-brand-gold cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Listings */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold">Listings</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Active Listings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Recently Sold</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Request a Private Showing</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold">Services</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Buyer Representation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seller Representation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Relocation Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Construction</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investment Properties</a></li>
            </ul>
          </div>

          {/* About & Communities */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold">About</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">About Katherine</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press & Recognition</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Testimonials</a></li>
            </ul>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold pt-4">Communities</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">McKinney</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Allen</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Prosper</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Frisco</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aubrey</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Plano</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold">Contact</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-brand-gold shrink-0 mt-1" />
                <p className="text-sm text-white/60">6051 W Virginia Parkway #100, McKinney, TX 75071</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <p className="text-sm text-white/60">(469) 734-7977</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <p className="text-sm text-white/60">(972) 562-3969 (office)</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={18} className="text-brand-gold shrink-0" />
                <p className="text-sm text-white/60">katherineniesman@ebby.com</p>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold">Contact</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">Contact Katherine</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Schedule a Consultation</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-12 border-t border-white/5 space-y-8">
          <div className="flex flex-wrap gap-6 text-[9px] uppercase tracking-widest text-white/20 font-bold">
            <span>REALTOR®</span>
            <span>MLS</span>
            <span>Equal Housing Opportunity</span>
            <span>Ebby Halliday Realtors</span>
          </div>
          <p className="text-[10px] text-white/20 leading-relaxed text-center md:text-left">
            Katherine Niesman is a licensed REALTOR in the state of Texas with Ebby Halliday Realtors. Texas Real Estate Commission Consumer Protection Notice. Texas Real Estate Commission Information About Brokerage Services. Equal Housing Opportunity. All information deemed reliable but not guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
}
