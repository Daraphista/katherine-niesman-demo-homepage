'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronDown, Instagram, Linkedin, Facebook, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  {
    name: 'Listings',
    href: '#',
    dropdown: [
      { name: 'Active Listings', href: '/listings/active' },
      { name: 'Recently Sold', href: '/listings/sold' },
      { name: 'Request a Private Showing', href: '/contact' },
    ],
  },
  { name: 'About', href: '/about' },
  { name: 'Communities', href: '/communities' },
  { name: 'Services', href: '/services' },
  { name: 'Press', href: '/press' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];

const burgerMenuLinks = [
  { name: 'Listings', href: '/listings' },
  { name: 'About Katherine', href: '/about' },
  { name: 'Communities', href: '/communities' },
  { name: 'Services', href: '/services' },
  { name: 'Relocation', href: '/relocation' },
  { name: 'Press & Recognition', href: '/press' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-4 flex items-center justify-between',
          isScrolled ? 'frosted-dark py-3' : 'bg-transparent'
        )}
      >
        {/* Logo */}
        <div className="flex-shrink-0">
          <a href="/" className="text-white font-serif text-xl md:text-2xl tracking-tight hover:text-brand-gold transition-colors">
            Katherine Niesman
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a
                href={link.href}
                className="text-white text-xs uppercase tracking-widest font-medium hover:text-brand-gold transition-colors flex items-center gap-1"
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} className="opacity-50" />}
              </a>

              {link.dropdown && (
                <AnimatePresence>
                  {activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-4 w-56 bg-brand-navy border border-white/10 p-4 space-y-3 shadow-2xl"
                    >
                      {link.dropdown.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          className="block text-[10px] uppercase tracking-widest text-white/70 hover:text-brand-gold transition-colors"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* Burger Menu Button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center gap-3 text-white group"
        >
          <span className="text-xs uppercase tracking-[0.2em] font-medium hidden md:block group-hover:text-brand-gold transition-colors">Menu</span>
          <div className="space-y-1.5">
            <div className="w-8 h-0.5 bg-white group-hover:bg-brand-gold transition-colors"></div>
            <div className="w-8 h-0.5 bg-white group-hover:bg-brand-gold transition-colors"></div>
            <div className="w-5 h-0.5 bg-white ml-auto group-hover:bg-brand-gold transition-colors"></div>
          </div>
        </button>
      </nav>

      {/* Mega Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-brand-navy flex flex-col md:flex-row"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 text-white hover:text-brand-gold transition-colors z-10"
            >
              <X size={40} strokeWidth={1} />
            </button>

            {/* Left Side: Agent Info (Desktop only) */}
            <div className="hidden md:flex w-1/3 h-full border-r border-white/5 flex-col justify-end relative overflow-hidden">
              <Image
                src="/images/stock/community-shot.png"
                alt="North Texas luxury community"
                fill
                className="object-cover opacity-40"
              />
              <div className="relative z-10 p-12 space-y-6">
                <div>
                  <h3 className="text-2xl font-serif text-white">Katherine Niesman</h3>
                  <p className="text-brand-gold text-xs uppercase tracking-widest mt-1">Licensed REALTOR® | Ebby Halliday</p>
                </div>
                <div className="space-y-2 text-white/50 text-sm">
                  <p>6051 W Virginia Parkway #100</p>
                  <p>McKinney, TX 75071</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Phone size={14} className="text-brand-gold" />
                    <p>(469) 734-7977</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-brand-gold" />
                    <p>katherineniesman@ebby.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Facebook size={18} className="text-white/40 hover:text-brand-gold cursor-pointer" />
                  <Instagram size={18} className="text-white/40 hover:text-brand-gold cursor-pointer" />
                  <Linkedin size={18} className="text-white/40 hover:text-brand-gold cursor-pointer" />
                </div>
              </div>
            </div>

            {/* Right Side: Links */}
            <div className="flex-1 h-full overflow-y-auto p-12 md:p-24 flex flex-col justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 md:gap-y-8">
                {burgerMenuLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                  >
                    <a
                      href={link.href}
                      className="text-3xl md:text-5xl font-serif text-white hover:text-brand-gold transition-colors"
                    >
                      {link.name}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
