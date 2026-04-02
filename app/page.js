'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Listings from '@/components/Listings';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Communities from '@/components/Communities';
import Offers from '@/components/Offers';
import Press from '@/components/Press';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import Social from '@/components/Social';
import ContactForm from '@/components/ContactForm';
import Offices from '@/components/Offices';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Listings />
      <About />
      <Stats />
      <Communities />
      <Offers />
      <Press />
      <Testimonials />
      <Blog />
      <Social />
      <ContactForm />
      <Offices />
      <Newsletter />
      <Footer />
    </main>
  );
}
