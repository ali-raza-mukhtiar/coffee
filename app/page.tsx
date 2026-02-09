'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import ProductShowcase from '@/components/ProductShowcase';
import FeatureSection from '@/components/FeatureSection';
import FinalCTA from '@/components/FinalCTA';
import Navbar from '@/components/Navbar';

const HeroCanvasAnimation = dynamic(
  () => import('@/components/HeroCanvasAnimation'),
  { ssr: false }
);

export default function Home() {

  useEffect(() => {
    // Smooth scroll is handled by Lenis
  }, []);

  return (
    <main className="bg-[#1A0F0A] min-h-screen selection:bg-[#4F9C8F] selection:text-white">
      <Navbar />
      {/* Hero: Scroll-Triggered Canvas Animation */}
      <HeroCanvasAnimation />

      {/* Product Showcase Section */}
      <ProductShowcase />

      {/* Feature Highlights Section */}
      <FeatureSection />

      {/* Final Call-to-Action */}
      <FinalCTA />

      {/* Footer / Copyright block */}
      <footer className="py-12 px-4 border-t border-[#5A4034]/30 text-center bg-[#1A0F0A]">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#C9B8A0] font-inter text-sm tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Artisan Coffee Brand. Crafted with Excellence.
          </p>
        </div>
      </footer>
    </main>
  );
}
