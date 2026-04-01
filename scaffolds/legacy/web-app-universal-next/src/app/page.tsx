'use client';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import Features from '@/components/home/Features';
import Showcase from '@/components/home/Showcase';
import Testimonials from '@/components/home/Testimonials';
import Pricing from '@/components/home/Pricing';
import Contact from '@/components/home/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        {/* Hero Section - Main landing area */}
        <Hero />
        
        {/* Features Section - Key features/benefits */}
        <Features />
        
        {/* Showcase Section - Product/feature showcase */}
        <Showcase />
        
        {/* Testimonials Section - Social proof */}
        <Testimonials />
        
        {/* Pricing Section - Pricing plans */}
        <Pricing />
        
        {/* Contact Section - Contact form/info */}
        <Contact />
      </main>
    </div>
  );
}
