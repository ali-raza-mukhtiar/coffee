'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import ProductShowcase from '@/components/ProductShowcase';

export default function ShowcasePage() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <main className="bg-[#1A0F0A] min-h-screen selection:bg-[#4F9C8F] selection:text-white">
            <Navbar />

            {/* Hero Header */}
            <section className="relative pt-48 pb-10 px-6 md:px-12 overflow-hidden">
                {/* Background Glow */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-[#4F9C8F]/30 rounded-full blur-[140px]" />
                    <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-[#D4A574]/20 rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="mb-8 inline-block"
                    >
                        <span className="px-6 py-2 rounded-full border border-[#4F9C8F]/30 bg-[#4F9C8F]/10 text-[#4F9C8F] text-xs font-bold uppercase tracking-[0.4em]">
                            The Full Collection
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="text-6xl md:text-[10rem] font-playfair font-bold text-[#F5E6D3] mb-10 leading-[0.9] tracking-tighter"
                    >
                        Our <span className="italic text-[#4F9C8F]">Signature</span> <br className="hidden md:block" /> Blends
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-lg md:text-2xl text-[#C9B8A0] font-inter max-w-3xl mx-auto leading-relaxed opacity-80"
                    >
                        Explore our meticulously curated selection of world-class coffee.
                        From high-altitude single origins to our secret house blends.
                    </motion.p>
                </div>
            </section>

            {/* Products - Removed extra padding since ProductShowcase has its own */}
            <div className="relative z-10 -mt-20">
                <ProductShowcase />
            </div>

            {/* CTA */}
            <section className="py-48 px-6 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2D1810]/20 to-transparent" />
                <div className="relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl font-playfair font-bold text-[#F5E6D3] mb-10"
                    >
                        Not sure what to choose?
                    </motion.h2>

                    <p className="text-xl text-[#C9B8A0] mb-14 max-w-2xl mx-auto font-inter leading-relaxed">
                        Take our 2-minute flavor quiz and find the bean that matches your soul perfectly.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(79, 156, 143, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-14 py-6 bg-[#4F9C8F] text-white rounded-full font-bold text-xl shadow-2xl transition-all duration-300"
                    >
                        Start Flavor Quiz
                    </motion.button>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 text-center border-t border-[#5A4034]/20 bg-[#1A0F0A]">
                <p className="text-white/30 text-xs tracking-widest uppercase font-inter">
                    &copy; {year ?? '—'} Artisan Coffee Brand. Crafted with Excellence.
                </p>
            </footer>
        </main>

    );
}
